import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion, toMilliseconds } from '../utils/motion-utils';

type Position = { x: number; y: number };

/** Layout position inside the container. Unlike a bounding box, it ignores running animations. */
function getPosition(item: HTMLElement, container: HTMLElement): Position {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = item;
    while (node && node !== container && container.contains(node)) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
    }
    // Without a positioned container, the walk ends at an ancestor, so remove the container's own offset.
    if (node !== container) {
        x -= container.offsetLeft;
        y -= container.offsetTop;
    }
    return { x, y };
}

/**
 * When `trigger` changes, slide the results that stay to their new place and fade in the new ones.
 * Other updates, such as typing in the search field, apply at once.
 */
export function useResultsTransition(trigger: string, itemSelector: string) {
    const resultsRef = useRef<HTMLDivElement>(null);
    const previousTrigger = useRef(trigger);
    const positions = useRef(new Map<HTMLElement, Position>());
    const animations = useRef(new Map<HTMLElement, Animation>());

    // Runs after every render so the last known positions are always current.
    useLayoutEffect(() => {
        const results = resultsRef.current;
        if (!results) return;

        const measure = () => {
            const items = [...results.querySelectorAll<HTMLElement>(itemSelector)];
            positions.current = new Map(items.map((item) => [item, getPosition(item, results)]));
        };

        const previousPositions = positions.current;
        measure();

        if (previousTrigger.current !== trigger) {
            previousTrigger.current = trigger;
            if (!prefersReducedMotion()) animate(results, previousPositions, positions.current, animations.current);
        }

        // Keep positions right when the window is resized between renders.
        const observer = new ResizeObserver(measure);
        observer.observe(results);
        return () => observer.disconnect();
    });

    return resultsRef;
}

function animate(results: HTMLElement, from: Map<HTMLElement, Position>, to: Map<HTMLElement, Position>, running: Map<HTMLElement, Animation>) {
    const tokens = window.getComputedStyle(results);
    const options = {
        duration: toMilliseconds(tokens.getPropertyValue('--duration-medium')) || 0,
        easing: tokens.getPropertyValue('--ease-standard').trim() || 'ease'
    };
    const play = (item: HTMLElement, keyframes: Keyframe[]) => {
        const animation = item.animate(keyframes, options);
        running.set(item, animation);
        animation.onfinish = () => {
            if (running.get(item) === animation) running.delete(item);
        };
    };
    const fadeIn = [{ opacity: 0 }, { opacity: 1 }];

    // An empty result has no items, so fade in its message instead.
    if (to.size === 0 && results.firstElementChild instanceof HTMLElement) play(results.firstElementChild, fadeIn);

    to.forEach((position, item) => {
        const previous = from.get(item);
        // Start from where an interrupted animation left the item.
        const interrupted = running.get(item);
        const offset = interrupted ? new DOMMatrixReadOnly(window.getComputedStyle(item).transform) : undefined;
        interrupted?.cancel();
        running.delete(item);

        if (!previous) {
            play(item, fadeIn);
            return;
        }
        const x = previous.x - position.x + (offset?.m41 ?? 0);
        const y = previous.y - position.y + (offset?.m42 ?? 0);
        if (x === 0 && y === 0) return;

        // Long trips would fly across the screen, so fade those in place.
        const isFar = Math.hypot(x, y) > window.innerHeight;
        play(item, isFar ? fadeIn : [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }]);
    });
}
