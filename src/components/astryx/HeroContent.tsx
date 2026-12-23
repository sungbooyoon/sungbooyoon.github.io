import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Button } from '@astryxdesign/core/Button';
import { Carousel } from '@astryxdesign/core/Carousel';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Icon } from '@astryxdesign/core/Icon';
import { Lightbox, type LightboxMedia } from '@astryxdesign/core/Lightbox';
import { Markdown } from '@astryxdesign/core/Markdown';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { useMemo, useState } from 'react';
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
                        <Heading level={2}>Research highlights</Heading>
                        <Carousel aria-label="Research highlights" gap={4} hasSnap>
                            {images.map((image, index) => (
                                <VStack as="figure" key={image.src} gap={2} width="min(80vw, 26rem)">
                                    <ClickableCard
                                        label={`Open image: ${image.alt || `Research highlight ${index + 1}`}`}
                                        onClick={() => openImage(index)}
                                        padding={0}
                                        className="media-card"
                                    >
                                        <AspectRatio ratio={16 / 9}>
                                            <img className="media-card-image" src={image.src} alt={image.alt} loading="eager" />
                                        </AspectRatio>
                                    </ClickableCard>
                                    {image.caption && (
                                        <VStack as="figcaption">
                                            <Text type="supporting" color="secondary">
                                                {image.caption}
                                            </Text>
                                        </VStack>
                                    )}
                                </VStack>
                            ))}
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
