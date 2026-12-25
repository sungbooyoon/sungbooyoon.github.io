import { Lightbox, type LightboxMedia } from '@astryxdesign/core/Lightbox';
import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion, toMilliseconds, transitionView } from '../utils/motion-utils';

export type LightboxImage = LightboxMedia & {
    /** Sharper version, shown once it has loaded. Must have the same aspect ratio as `src`. */
    fullSrc?: string;
};

const swipeDistance = 48;
const maxImageWait = 300;

function findCard(index: number) {
    return document.querySelector(`[data-lightbox-index="${index}"]`)?.closest<HTMLElement>('.media-card');
}

/** Fades a copy of the current image out over the next one. A view transition would ignore clicks until it ends. */
function fadeOutCurrentImage(dialog: HTMLDialogElement) {
    const image = dialog.querySelector('img');
    if (!image || prefersReducedMotion()) return;
    const { left, top, width, height } = image.getBoundingClientRect();
    const copy = image.cloneNode() as HTMLImageElement;
    copy.alt = '';
    Object.assign(copy.style, {
        position: 'fixed',
        left: `${left}px`,
        top: `${top}px`,
        width: `${width}px`,
        height: `${height}px`,
        padding: '0',
        transform: 'none',
        viewTransitionName: 'none'
    });
    dialog.querySelectorAll(':scope > img').forEach((earlierCopy) => earlierCopy.remove());
    dialog.append(copy);
    const tokens = getComputedStyle(dialog);
    copy.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: toMilliseconds(tokens.getPropertyValue('--duration-medium')),
        easing: tokens.getPropertyValue('--ease-standard')
    }).finished.finally(() => copy.remove());
}

/** Opens images in a lightbox. Mark each thumbnail with `data-lightbox-index`, so that it can grow into the opened image. */
export function useImageLightbox(images: LightboxImage[]) {
    const [isOpen, setIsOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
    const dialogRef = useRef<HTMLDialogElement>(null);
    const namedCardRef = useRef<HTMLElement | null>(null);
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (!isOpen) return;
        let isCurrent = true;
        for (const image of [images[index], images[index + 1], images[index - 1]]) {
            const src = image?.fullSrc;
            if (!src) continue;
            const loader = new Image();
            loader.src = src;
            loader
                .decode()
                .then(() => isCurrent && setLoaded((current) => (current.has(src) ? current : new Set(current).add(src))))
                .catch(() => {});
        }
        return () => {
            isCurrent = false;
        };
    }, [images, index, isOpen]);

    /** The view transition pairs the named card with the opened image. */
    const nameCard = useCallback((card: HTMLElement | null = null) => {
        namedCardRef.current?.style.removeProperty('view-transition-name');
        card?.style.setProperty('view-transition-name', 'lightbox-image');
        namedCardRef.current = card;
    }, []);

    const show = useCallback(
        async (update: () => void) => {
            nameCard();
            flushSync(update);
            const dialog = dialogRef.current;
            // Keeps the arrow keys working when the pressed button is gone, without a focus ring on the close button.
            if (dialog && (document.activeElement === document.body || !dialog.dataset.shown)) dialog.focus();
            if (dialog) dialog.dataset.shown = 'true';
            const decoded = dialog?.querySelector('img')?.decode();
            await Promise.race([decoded?.catch(() => {}), new Promise((resolve) => setTimeout(resolve, maxImageWait))]);
        },
        [nameCard]
    );

    const openImage = useCallback(
        (nextIndex: number) => {
            nameCard(findCard(nextIndex));
            transitionView(() =>
                show(() => {
                    setIndex(nextIndex);
                    setIsOpen(true);
                })
            ).then(() => {
                // A click during the animation moves the focus out of the dialog.
                if (dialogRef.current?.open && document.activeElement === document.body) dialogRef.current.focus();
            });
        },
        [nameCard, show]
    );

    const showImage = (nextIndex: number) => {
        if (nextIndex < 0 || nextIndex >= images.length) return;
        if (dialogRef.current) fadeOutCurrentImage(dialogRef.current);
        show(() => setIndex(nextIndex));
    };

    const close = () => {
        const card = findCard(index);
        const finished = transitionView(() => {
            delete dialogRef.current?.dataset.shown;
            flushSync(() => setIsOpen(false));
            card?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
            nameCard(card);
        });
        finished.then(() => {
            if (!dialogRef.current?.open && namedCardRef.current === card) nameCard();
        });
    };

    const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
        // The area around the image. Lightbox itself only handles clicks on the dialog, which that area covers.
        // Repeated clicks do not close it, because the next button disappears under the pointer at the last image.
        if ((event.target as Element).parentElement === event.currentTarget && event.detail < 2) close();
    };

    const handleTouchStart = (event: TouchEvent<HTMLDialogElement>) => {
        const image = event.currentTarget.querySelector('img');
        const isZoomed = image != null && getComputedStyle(image).transform !== 'none';
        const touch = event.touches[0];
        touchStartRef.current = event.touches.length === 1 && !isZoomed ? { x: touch.clientX, y: touch.clientY } : null;
    };

    const handleTouchEnd = (event: TouchEvent<HTMLDialogElement>) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;
        const x = event.changedTouches[0].clientX - start.x;
        const y = event.changedTouches[0].clientY - start.y;
        if (Math.abs(x) > swipeDistance && Math.abs(x) > Math.abs(y)) showImage(index + (x < 0 ? 1 : -1));
        else if (y > swipeDistance) close();
    };

    const lightbox = images.length > 0 && (
        <Lightbox
            ref={dialogRef}
            tabIndex={-1}
            isOpen={isOpen}
            onOpenChange={(nextIsOpen) => !nextIsOpen && close()}
            media={images.map(({ fullSrc, ...image }) => (fullSrc && loaded.has(fullSrc) ? { ...image, src: fullSrc } : image))}
            index={index}
            onIndexChange={showImage}
            onClick={handleClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            hasZoom
        />
    );

    return { openImage, lightbox };
}
