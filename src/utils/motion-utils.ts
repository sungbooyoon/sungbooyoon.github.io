export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Computed durations can be serialized in seconds or milliseconds. */
export function toMilliseconds(duration: string) {
    const value = Number.parseFloat(duration);
    return duration.trim().endsWith('ms') ? value : value * 1000;
}
