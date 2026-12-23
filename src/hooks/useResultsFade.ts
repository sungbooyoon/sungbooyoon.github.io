import { useEffect, useRef } from 'react';

/** Computed durations can be serialized in seconds or milliseconds. */
function toMilliseconds(duration: string) {
    const value = Number.parseFloat(duration);
    return duration.trim().endsWith('ms') ? value : value * 1000;
}

/** Fade filtered results with the theme's motion tokens whenever `trigger` changes. */
export function useResultsFade(trigger: string) {
    const resultsRef = useRef<HTMLDivElement>(null);
    const hasRendered = useRef(false);

    useEffect(() => {
        if (!hasRendered.current) {
            hasRendered.current = true;
            return;
        }
        const results = resultsRef.current;
        if (!results || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const tokens = window.getComputedStyle(results);
        const animation = results.animate([{ opacity: 0.65 }, { opacity: 1 }], {
            duration: toMilliseconds(tokens.getPropertyValue('--duration-fast-max')) || 0,
            easing: tokens.getPropertyValue('--ease-standard').trim() || 'ease'
        });
        return () => animation.cancel();
    }, [trigger]);

    return resultsRef;
}
