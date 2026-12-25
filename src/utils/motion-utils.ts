export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Animates a DOM update where the browser supports it. Resolves when the animation ends or is interrupted. */
export async function transitionView(update: () => void | Promise<void>) {
    if (!('startViewTransition' in document) || prefersReducedMotion()) {
        await update();
        return;
    }
    const transition = document.startViewTransition(update);
    // A newer transition cancels this one, which still applies its update.
    transition.ready.catch(() => {});
    await transition.finished.catch(() => {});
}

/** Computed durations can be serialized in seconds or milliseconds. */
export function toMilliseconds(duration: string) {
    const value = Number.parseFloat(duration);
    return duration.trim().endsWith('ms') ? value : value * 1000;
}
