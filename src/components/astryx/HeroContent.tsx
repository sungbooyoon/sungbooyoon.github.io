import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Button } from '@astryxdesign/core/Button';
import { Carousel } from '@astryxdesign/core/Carousel';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Icon } from '@astryxdesign/core/Icon';
import { Link } from '@astryxdesign/core/Link';
import { Markdown } from '@astryxdesign/core/Markdown';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { useImageLightbox, type LightboxImage } from '../../hooks/useImageLightbox';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import type { NewsItem } from '../../types';
import NewsList from './NewsList';

type HeroAction = {
    text: string;
    href: string;
};

type HeroImage = LightboxImage & {
    href?: string;
};

type HeroContentProps = {
    locale: Locale;
    title?: string;
    text?: string;
    images: HeroImage[];
    actions: HeroAction[];
    news: NewsItem[];
};

export default function HeroContent({ locale, title, text, images, actions, news }: HeroContentProps) {
    const t = ui[locale];
    const { openImage, lightbox } = useImageLightbox(images);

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
                                    href={localizePath(action.href, locale)}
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
                {images.length > 0 && (
                    <VStack as="section" gap={4} width="100%">
                        <Heading level={2}>{t.researchHighlights}</Heading>
                        <Carousel aria-label={t.researchHighlights} gap={4} hasSnap>
                            {images.map((image, index) => (
                                <VStack as="figure" key={image.src} gap={2} width="min(80vw, 26rem)">
                                    <ClickableCard
                                        label={`${t.openImage}: ${image.alt || index + 1}`}
                                        onClick={() => openImage(index)}
                                        padding={0}
                                        className="media-card"
                                    >
                                        <AspectRatio ratio={16 / 9}>
                                            <img className="media-card-image" src={image.src} alt={image.alt} loading="eager" data-lightbox-index={index} />
                                        </AspectRatio>
                                    </ClickableCard>
                                    {image.caption && (
                                        <VStack as="figcaption">
                                            {image.href ? (
                                                <Link href={localizePath(image.href, locale)} type="supporting" color="secondary" hasUnderline isStandalone>
                                                    {image.caption}
                                                </Link>
                                            ) : (
                                                <Text type="supporting" color="secondary">
                                                    {image.caption}
                                                </Text>
                                            )}
                                        </VStack>
                                    )}
                                </VStack>
                            ))}
                        </Carousel>
                    </VStack>
                )}
                {news.length > 0 && <NewsList title={t.news} items={news} />}
            </VStack>
            {lightbox}
        </>
    );
}
