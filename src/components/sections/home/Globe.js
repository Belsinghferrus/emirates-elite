"use client";

import { useEffect, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";

const HQ = "dubai";
const SAMPLES = 64;
const clampLat = (v) => Math.max(-60, Math.min(60, v));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const hasCoords = (c) => Array.isArray(c?.coords) && c.coords.length === 2;

function toRgb(hex) {
    const h = hex.replace("#", "").trim();
    const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function Globe({ cities = [], destinations = [], routes = [], ariaLabel, hint }) {
    const wrap = useRef(null);
    const canvas = useRef(null);
    const activeRef = useRef(HQ);
    const focusRef = useRef(() => { });
    const [active, setActive] = useState(HQ);

    const select = (id) => {
        activeRef.current = id;
        setActive(id);
        focusRef.current(id);
    };

    useEffect(() => {
        const el = canvas.current;
        const ctx = el.getContext("2d");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Points: offices/partners (main) and destinations (minor)
        const main = cities.filter(hasCoords).map((c) => ({ ...c, kind: c.id === HQ ? "hq" : "main" }));
        const minor = destinations.filter(hasCoords).map((c) => ({ ...c, kind: "minor" }));
        const points = [...main, ...minor];
        const byId = Object.fromEntries(points.map((p) => [p.id, p]));
        const hq = byId[HQ] ?? main[0];
        if (!hq) {
            console.warn("[Globe] No cities with coordinates. Check src/content/locations.js");
            return;
        }

        // Accent colour from the CSS token
        const accentHex = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#c41e3a";
        const [ar, ag, ab] = toRgb(accentHex);
        const accent = (a) => `rgba(${ar},${ag},${ab},${a})`;

        // Arcs: Dubai to every other point, plus the extra routes
        const pairs = [
            ...points.filter((p) => p.id !== hq.id).map((p) => [hq, p]),
            ...routes.map(([a, b]) => [byId[a], byId[b]]).filter(([a, b]) => a && b),
        ];
        const arcs = pairs.map(([a, b], i) => {
            const interp = geoInterpolate(a.coords, b.coords);
            const dist = geoDistance(a.coords, b.coords); // radians, 0..π
            return {
                interp,
                lift: Math.min(0.32, 0.06 + dist * 0.16), // longer routes arc higher
                offset: (i * 0.137) % 1, // staggers the travelling dots
                speed: 3200 + dist * 1800, // ms per trip
            };
        });

        // State
        let rot = [-hq.coords[0] + 20, -hq.coords[1] - 5];
        let vel = [0, 0];
        let drag = null;
        let hovered = null;
        let tween = null;
        let land = null;
        let visible = true;
        let idleSince = performance.now();
        let size = 0;
        let raf = 0;

        const projection = geoOrthographic().clipAngle(90).precision(0.6);
        const path = geoPath(projection, ctx);
        const graticule = geoGraticule10();
        const font = getComputedStyle(document.body).fontFamily;

        const resize = () => {
            const w = wrap.current?.getBoundingClientRect().width ?? 0;
            if (!Number.isFinite(w) || w < 10) return; // not laid out yet
            size = w;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            el.width = Math.round(size * dpr);
            el.height = Math.round(size * dpr);
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            projection.translate([size / 2, size / 2]).scale(size / 2 / 1.22);
        };

        const ro = new ResizeObserver(resize);
        ro.observe(wrap.current);
        resize();

        import("world-atlas/land-110m.json").then((m) => {
            const topo = m.default;
            land = feature(topo, topo.objects.land);
        });

        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
        io.observe(el);

        const center = () => [-rot[0], -rot[1]];
        const onFront = (coords) => geoDistance(coords, center()) < Math.PI / 2 - 0.03;

        // Screen position of a point lifted above the surface, and whether it can be seen
        const lifted = (coords, h) => {
            const [cx, cy] = projection.translate();
            const p = projection(coords);
            const theta = geoDistance(coords, center());
            const visibleP = Math.cos(theta) > 0 || (1 + h) * Math.sin(theta) > 1;
            return { x: cx + (p[0] - cx) * (1 + h), y: cy + (p[1] - cy) * (1 + h), visible: visibleP };
        };

        const drawArc = (arc, t) => {
            ctx.beginPath();
            let drawing = false;
            for (let i = 0; i <= SAMPLES; i++) {
                const s = i / SAMPLES;
                const pt = lifted(arc.interp(s), arc.lift * Math.sin(Math.PI * s));
                if (pt.visible) {
                    drawing ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y);
                    drawing = true;
                } else drawing = false;
            }
            ctx.strokeStyle = accent(0.45);
            ctx.lineWidth = 1;
            ctx.stroke();

            if (reduce) return;
            // Travelling glow
            const s = ((t / arc.speed + arc.offset) % 1);
            const head = lifted(arc.interp(s), arc.lift * Math.sin(Math.PI * s));
            if (!head.visible) return;
            ctx.beginPath();
            ctx.arc(head.x, head.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = accent(1);
            ctx.shadowColor = accent(1);
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
        };

        const drawLabel = (x, y, text) => {
            ctx.font = `400 13px ${font}`;
            const w = ctx.measureText(text).width + 20;
            const lx = Math.min(x + 12, size - w - 4);
            const ly = Math.max(4, y - 32);
            ctx.fillStyle = "rgba(10,10,10,0.92)";
            ctx.strokeStyle = accent(0.6);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(lx, ly, w, 26, 13);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fff";
            ctx.textBaseline = "middle";
            ctx.fillText(text, lx + 10, ly + 13);
        };

        const draw = (t) => {
            if (!size) return; // wait until the canvas has a real size

            // Recover if the rotation ever becomes invalid
            if (!Number.isFinite(rot[0]) || !Number.isFinite(rot[1])) {
                rot = [-hq.coords[0] + 20, -hq.coords[1] - 5];
                vel = [0, 0];
            }

            projection.rotate(rot);
            const r = projection.scale();
            const [cx, cy] = projection.translate();
            if (!Number.isFinite(r) || r <= 0 || !Number.isFinite(cx) || !Number.isFinite(cy)) return;
            ctx.clearRect(0, 0, size, size);

            // Sphere
            const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
            g.addColorStop(0, "#2a2a2a");
            g.addColorStop(1, "#0c0c0c");
            ctx.beginPath();
            path({ type: "Sphere" });
            ctx.fillStyle = g;
            ctx.fill();

            // Graticule
            ctx.beginPath();
            path(graticule);
            ctx.strokeStyle = "rgba(255,255,255,0.05)";
            ctx.lineWidth = 0.6;
            ctx.stroke();

            // Land
            if (land) {
                ctx.beginPath();
                path(land);
                ctx.fillStyle = "#3a3a3a";
                ctx.fill();
                ctx.strokeStyle = "rgba(255,255,255,0.08)";
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }

            // Rim
            ctx.beginPath();
            path({ type: "Sphere" });
            ctx.strokeStyle = "rgba(255,255,255,0.12)";
            ctx.lineWidth = 1;
            ctx.stroke();

            // Markers (on the surface, front side only)
            let label = null;
            for (const p of points) {
                if (!onFront(p.coords)) continue;
                const [x, y] = projection(p.coords);
                const on = p.id === hovered || p.id === activeRef.current;

                if (p.kind === "hq" && !reduce) {
                    const k = (t / 1800) % 1;
                    ctx.beginPath();
                    ctx.arc(x, y, 5 + k * 20, 0, Math.PI * 2);
                    ctx.strokeStyle = accent(0.6 * (1 - k));
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }

                const radius = p.kind === "hq" ? 5 : p.kind === "main" ? (on ? 4.2 : 3.4) : on ? 3.4 : 2.2;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fillStyle = p.kind === "minor" && !on ? accent(0.85) : accent(1);
                ctx.shadowColor = accent(1);
                ctx.shadowBlur = on ? 18 : p.kind === "minor" ? 6 : 10;
                ctx.fill();
                ctx.shadowBlur = 0;

                if (p.id === hovered || (hovered === null && p.id === activeRef.current)) label = { x, y, text: p.name };
            }

            // Arcs (drawn above the surface)
            for (const arc of arcs) drawArc(arc, t);

            if (label) drawLabel(label.x, label.y, label.text);
        };

        const loop = (t) => {
            raf = requestAnimationFrame(loop);
            if (!visible) return;
            if (tween) {
                const k = Math.min(1, (t - tween.start) / tween.dur);
                const e = easeInOut(k);
                rot = [tween.from[0] + tween.delta[0] * e, tween.from[1] + tween.delta[1] * e];
                if (k === 1) tween = null;
            } else if (!drag) {
                if (Math.abs(vel[0]) > 0.01 || Math.abs(vel[1]) > 0.01) {
                    rot = [rot[0] + vel[0], clampLat(rot[1] + vel[1])];
                    vel = [vel[0] * 0.94, vel[1] * 0.94];
                } else if (!reduce && hovered === null && t - idleSince > 2500) {
                    rot = [rot[0] + 0.06, rot[1]];
                }
            }
            draw(t);
        };
        raf = requestAnimationFrame(loop);

        focusRef.current = (id) => {
            const c = byId[id];
            if (!c) return;
            const target = [-c.coords[0], clampLat(-c.coords[1] + 8)];
            const dLon = ((((target[0] - rot[0]) % 360) + 540) % 360) - 180;
            tween = { start: performance.now(), dur: reduce ? 1 : 1200, from: [...rot], delta: [dLon, target[1] - rot[1]] };
            vel = [0, 0];
            idleSince = performance.now() + 4000;
        };

        // Pointer: drag, hover, click
        const local = (e) => {
            const b = el.getBoundingClientRect();
            return [e.clientX - b.left, e.clientY - b.top];
        };
        const hitTest = ([mx, my]) => {
            let best = null;
            let bestD = 16;
            for (const p of points) {
                if (!onFront(p.coords)) continue;
                const [x, y] = projection(p.coords);
                const d = Math.hypot(x - mx, y - my);
                if (d < bestD) (best = p.id), (bestD = d);
            }
            return best;
        };

        const onDown = (e) => {
            const [x, y] = local(e);
            drag = { x, y, startX: x, startY: y };
            vel = [0, 0];
            tween = null;
            el.setPointerCapture(e.pointerId);
            el.style.cursor = "grabbing";
        };
        const onMove = (e) => {
            const p = local(e);
            if (drag) {
                const k = 90 / Math.max(1, projection.scale());
                const dx = p[0] - drag.x;
                const dy = p[1] - drag.y;
                rot = [rot[0] + dx * k, clampLat(rot[1] - dy * k)];
                vel = [dx * k, -dy * k];
                drag.x = p[0];
                drag.y = p[1];
            } else {
                hovered = hitTest(p);
                el.style.cursor = hovered ? "pointer" : "grab";
            }
        };
        const onUp = (e) => {
            if (!drag) return;
            const p = local(e);
            const moved = Math.hypot(p[0] - drag.startX, p[1] - drag.startY);
            drag = null;
            idleSince = performance.now();
            el.style.cursor = "grab";
            if (moved < 5) {
                const hit = hitTest(p);
                if (hit) {
                    activeRef.current = hit;
                    setActive(hit);
                    focusRef.current(hit);
                }
            }
        };
        const onCancel = () => {
            drag = null;
            el.style.cursor = "grab";
        };
        const onLeave = () => (hovered = null);

        el.addEventListener("pointerdown", onDown);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onCancel);
        el.addEventListener("pointerleave", onLeave);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            el.removeEventListener("pointerdown", onDown);
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerup", onUp);
            el.removeEventListener("pointercancel", onCancel);
            el.removeEventListener("pointerleave", onLeave);
        };
    }, [cities, destinations, routes]);

    return (
        <div>
            <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[44rem]">
                <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-accent/10 blur-3xl" />
                <canvas ref={canvas} role="img" aria-label={ariaLabel} className="relative block cursor-grab touch-pan-y select-none" />
            </div>

            <p className="mt-2 text-center text-xs text-paper/45">{hint}</p>

            <ul className="mt-6 flex flex-wrap justify-center gap-2">
                {cities.filter(hasCoords).map((c) => (
                    <li key={c.id}>
                        <button
                            type="button"
                            aria-pressed={active === c.id}
                            onClick={() => select(c.id)}
                            className={`flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300 ${active === c.id
                                    ? "border-paper bg-paper text-ink"
                                    : "border-paper/25 text-paper/70 hover:border-paper hover:text-paper"
                                }`}
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {c.name}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}