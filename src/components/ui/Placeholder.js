export default function Placeholder({ label = "Image", tone = "dark", className = "" }) {
    const bg =
      tone === "dark"
        ? "bg-[radial-gradient(120%_80%_at_70%_30%,#3a3a3a_0%,#141414_55%,#0a0a0a_100%)] text-paper/40"
        : "bg-[radial-gradient(120%_80%_at_70%_30%,#ffffff_0%,#e7e7e4_60%,#d9d9d6_100%)] text-ink/40";
    return (
      <div className={`absolute inset-0 grid place-items-end p-4 ${bg} ${className}`} aria-hidden="true">
        <span className="text-xs tracking-wide">{label}</span>
      </div>
    );
  }