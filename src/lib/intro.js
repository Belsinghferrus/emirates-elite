// Seconds until the intro curtain starts lifting (0 when there is no intro)
export function introDelay() {
    if (typeof document === "undefined") return 0;
    if (!document.documentElement.classList.contains("intro-active")) return 0;
    const anim = document.querySelector(".intro__logo")?.getAnimations?.()[0];
    const elapsed = (anim?.currentTime ?? 0) / 1000;
    return Math.max(0, 1.75 - elapsed);
  }