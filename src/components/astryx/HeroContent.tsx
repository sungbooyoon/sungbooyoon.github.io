import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Button } from '@astryxdesign/core/Button';
import { Carousel } from '@astryxdesign/core/Carousel';
import { Icon } from '@astryxdesign/core/Icon';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Lightbox, type LightboxMedia } from '@astryxdesign/core/Lightbox';
import { Markdown } from '@astryxdesign/core/Markdown';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { PauseIcon, PlayIcon } from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import { useHeroAutoplay } from '../../hooks/useHeroAutoplay';
import type { NewsItem } from '../../types';
import NewsList from './NewsList';

type HeroImage = {
    src: string;
    alt: string;
    caption?: string;
};

type HeroAction = {
    text: string;
    href: string;
};

type HeroContentProps = {
    title?: string;
    text?: string;
    images: HeroImage[];
    actions: HeroAction[];
    news: NewsItem[];
};

export default function HeroContent({ title, text, images, actions, news }: HeroContentProps) {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const hasMultiple = images.length > 1;
    const { carouselRef, move } = useHeroAutoplay(images.length, isPaused || isLightboxOpen);
    const slides = hasMultiple ? [...images, ...images, ...images] : images;
    const lightboxMedia = useMemo<LightboxMedia[]>(() => images.map((image) => ({ src: image.src, alt: image.alt, caption: image.caption })), [images]);

    const openImage = (index: number) => {
        setLightboxIndex(index);
        setIsLightboxOpen(true);
    };

    return (
        <>
            <VStack as="section" gap={8} width="100%">
                {title && (
                    <Heading level={1} type="display-2">
                        {title}
                    </Heading>
                )}
                {text && (
                    <Markdown contentWidth="100%" contentAlign="start" density="default" headingLevelStart={1} autolink="gfm">
                        {text}
                    </Markdown>
                )}
                {actions.length > 0 && (
                    <HStack gap={2} wrap="wrap">
                        {actions.map((action, index) => {
                            const isExternal = action.href.startsWith('http');
                            return (
                                <Button
                                    key={action.href}
                                    label={action.text}
                                    href={action.href}
                                    variant={index === 0 ? 'primary' : 'secondary'}
                                    size="md"
                                    target={isExternal ? '_blank' : undefined}
                                    rel={isExternal ? 'noopener noreferrer' : undefined}
                                    endContent={isExternal ? <Icon icon="externalLink" size="sm" color="inherit" /> : undefined}
                                />
                            );
                        })}
                    </HStack>
                )}
                {news.length > 0 && <NewsList items={news} />}
                {images.length > 0 && (
                    <VStack as="section" gap={4} width="100%">
                        <HStack width="100%" hAlign="between" vAlign="center" gap={4}>
                            <Heading level={2} type="display-3">
                                Research highlights
                            </Heading>
                            {hasMultiple && (
                                <HStack gap={1} vAlign="center">
                                    <IconButton
                                        label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                                        tooltip={isPaused ? 'Play' : 'Pause'}
                                        variant="ghost"
                                        size="sm"
                                        icon={<Icon icon={isPaused ? PlayIcon : PauseIcon} size="sm" color="inherit" />}
                                        onClick={() => setIsPaused((paused) => !paused)}
                                    />
                                    <IconButton
                                        label="Previous image"
                                        tooltip="Previous"
                                        variant="ghost"
                                        size="sm"
                                        icon={<Icon icon="chevronLeft" size="sm" color="inherit" />}
                                        onClick={() => move(-1)}
                                    />
                                    <IconButton
                                        label="Next image"
                                        tooltip="Next"
                                        variant="ghost"
                                        size="sm"
                                        icon={<Icon icon="chevronRight" size="sm" color="inherit" />}
                                        onClick={() => move(1)}
                                    />
                                </HStack>
                            )}
                        </HStack>
                        <Carousel ref={carouselRef} aria-label="Research highlights" gap={4} hasSnap hasButtons={false} hasEdgeFade={false}>
                            {slides.map((image, index) => {
                                // Copies stay clickable because they can be on screen, but only the middle set is exposed to assistive tech.
                                const isCopy = hasMultiple && (index < images.length || index >= images.length * 2);
                                return (
                                    <VStack as="figure" key={`${index}-${image.src}`} gap={2} width="min(80vw, 26rem)" aria-hidden={isCopy || undefined}>
                                        <button
                                            type="button"
                                            className="hero-media hero-lightbox-trigger"
                                            tabIndex={isCopy ? -1 : undefined}
                                            aria-label={`Open image: ${image.alt || `Research highlight ${(index % images.length) + 1}`}`}
                                            onClick={() => openImage(index % images.length)}
                                        >
                                            <AspectRatio ratio={16 / 9}>
                                                <img className="hero-image" src={image.src} alt={image.alt} loading="eager" />
                                            </AspectRatio>
                                        </button>
                                        {image.caption && (
                                            <VStack as="figcaption">
                                                <Text type="supporting" color="secondary">
                                                    {image.caption}
                                                </Text>
                                            </VStack>
                                        )}
                                    </VStack>
                                );
                            })}
                        </Carousel>
                    </VStack>
                )}
            </VStack>
            {lightboxMedia.length > 0 && (
                <Lightbox
                    isOpen={isLightboxOpen}
                    onOpenChange={setIsLightboxOpen}
                    media={lightboxMedia}
                    index={lightboxIndex}
                    onIndexChange={setLightboxIndex}
                    hasZoom
                />
            )}
        </>
    );
}
