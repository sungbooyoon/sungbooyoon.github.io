import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { Link } from '@astryxdesign/core/Link';
import { Markdown } from '@astryxdesign/core/Markdown';
import type { MarkdownInlinePlugin, MarkdownSource } from '@astryxdesign/core/Markdown';
import { Outline, parseOutlineFromMarkdown } from '@astryxdesign/core/Outline';
import { Selector } from '@astryxdesign/core/Selector';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { LinkIcon, PlayCircleIcon } from '@heroicons/react/24/outline';
import { Children, Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useImageLightbox, type LightboxImage } from '../../hooks/useImageLightbox';
import type { Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import type { ImageSizes } from '../../utils/markdown-utils';
import { prefersReducedMotion } from '../../utils/motion-utils';
import type { PublicationBadge } from '../../utils/publication-utils';

type OutlinedMarkdownProps = {
    locale: Locale;
    content: string;
    imageSizes?: ImageSizes;
    enableLightbox?: boolean;
    outlineDepth?: number;
    /** Ids for the headings, in order. Astryx makes them from Latin letters only, so a translation takes those of the English page. */
    headingIds?: string[];
    publicationActions?: boolean;
    sectioned?: boolean;
    sources?: Record<string, MarkdownSource>;
    organizationIcons?: Record<string, { src: string; label: string }>;
};

type MarkdownSection = {
    content: string;
    sectionIndex?: number;
};

const markdownImagePattern = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
const imageRunPattern = new RegExp(`${markdownImagePattern.source}(?:[ \\t]*\\n${markdownImagePattern.source})*`, 'g');

// {{badge:Best Paper}}, or {{badge:Best Paper|Name of the award}} to show the award under its own name.
const createAwardBadgePlugin = (locale: Locale): MarkdownInlinePlugin => ({
    pattern: /\{\{badge:(Best Paper|Editor's Choice|Invited to Special Issue)(?:\|([^}]+))?\}\}/g,
    render: (match, key) => (
        <Badge
            key={key}
            label={match[2] ?? ui[locale].badges[match[1] as PublicationBadge]}
            variant={match[1] === 'Best Paper' ? 'yellow' : match[1] === "Editor's Choice" ? 'red' : 'blue'}
        />
    )
});

function childText(children: ReactNode) {
    return Children.toArray(children)
        .filter((child): child is string | number => typeof child === 'string' || typeof child === 'number')
        .join('')
        .trim();
}

function PublicationLink({ href, children }: { href: string; children: ReactNode }) {
    const label = childText(children);
    const isAction = label === 'DOI' || label === 'Video';

    if (isAction) {
        const isVideo = label === 'Video';
        return (
            <Button
                label={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                icon={<Icon icon={isVideo ? PlayCircleIcon : LinkIcon} size="sm" color="inherit" />}
                className="publication-action-button"
            />
        );
    }

    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    return (
        <Link href={href} isExternalLink={isExternal}>
            {children}
        </Link>
    );
}

/**
 * Astryx Markdown ignores custom components for standalone images, so render them through an inline plugin.
 * Images on consecutive lines, without a blank line between them, share one token and form a gallery.
 */
function replaceImagesWithTokens(content: string) {
    let index = 0;
    return content.replace(imageRunPattern, (run) => {
        const first = index;
        index += [...run.matchAll(markdownImagePattern)].length;
        return `{{image:${first}-${index - 1}}}`;
    });
}

function splitMarkdownSections(content: string): MarkdownSection[] {
    const matches = [...content.matchAll(/^##\s+/gm)];
    if (matches.length === 0) return [{ content }];

    const sections: MarkdownSection[] = [];
    const firstHeadingIndex = matches[0].index ?? 0;
    const preamble = content.slice(0, firstHeadingIndex).trim();
    if (preamble) sections.push({ content: preamble });

    matches.forEach((match, sectionIndex) => {
        const start = match.index ?? 0;
        const end = matches[sectionIndex + 1]?.index ?? content.length;
        sections.push({ content: content.slice(start, end).trim(), sectionIndex });
    });

    return sections;
}

export default function OutlinedMarkdown({
    locale,
    content,
    imageSizes,
    enableLightbox = false,
    outlineDepth,
    headingIds,
    publicationActions = false,
    sectioned = false,
    sources,
    organizationIcons
}: OutlinedMarkdownProps) {
    const t = ui[locale];
    const contentRef = useRef<HTMLDivElement>(null);
    const lightboxMedia = useMemo<LightboxImage[]>(
        () =>
            [...content.matchAll(markdownImagePattern)].map((match) => ({
                alt: match[1] || t.projectImage,
                caption: match[1] || undefined,
                src: match[2]
            })),
        [content, t]
    );
    const { openImage, lightbox } = useImageLightbox(lightboxMedia);
    const allItems = useMemo(
        () => parseOutlineFromMarkdown(content).map((item, index) => ({ ...item, id: headingIds?.[index] ?? item.id })),
        [content, headingIds]
    );
    const items = useMemo(() => (outlineDepth == null ? allItems : allItems.filter((item) => item.level <= outlineDepth)), [allItems, outlineDepth]);
    const sections = useMemo(() => {
        const prepared = enableLightbox ? replaceImagesWithTokens(content) : content;
        return sectioned ? splitMarkdownSections(prepared) : [{ content: prepared }];
    }, [content, enableLightbox, sectioned]);
    const inlinePlugins = useMemo<MarkdownInlinePlugin[]>(() => {
        const plugins = [createAwardBadgePlugin(locale)];
        if (enableLightbox) {
            plugins.push({
                pattern: /\{\{image:(\d+)-(\d+)\}\}/g,
                render: (match, key) => {
                    const index = Number(match[1]);
                    const images = lightboxMedia.slice(index, Number(match[2]) + 1);
                    if (images.length > 1) {
                        return (
                            <Grid key={key} columns={{ minWidth: images.length % 2 === 0 ? 280 : 200, repeat: 'fit' }} gap={4} width="100%">
                                {images.map((image, offset) => (
                                    <ClickableCard
                                        key={image.src}
                                        label={`${t.openImage}: ${image.alt}`}
                                        onClick={() => openImage(index + offset)}
                                        variant="transparent"
                                        padding={0}
                                        className="media-card"
                                    >
                                        <AspectRatio ratio={16 / 9}>
                                            <img className="media-card-image" src={image.src} alt={image.alt} data-lightbox-index={index + offset} />
                                        </AspectRatio>
                                    </ClickableCard>
                                ))}
                            </Grid>
                        );
                    }

                    const { src, alt } = images[0];
                    return (
                        <ClickableCard
                            key={key}
                            label={`${t.openImage}: ${alt}`}
                            onClick={() => openImage(index)}
                            variant="transparent"
                            padding={0}
                            width="fit-content"
                            maxWidth="100%"
                            className="media-card"
                        >
                            <img className="document-image" src={src} alt={alt} {...imageSizes?.[src]} data-lightbox-index={index} />
                        </ClickableCard>
                    );
                }
            });
        }
        if (!organizationIcons) return plugins;

        plugins.push({
            pattern: /\{\{organization:([a-z-]+)\}\}/g,
            render: (match, key) => {
                const organization = organizationIcons[match[1]];
                if (!organization) return null;

                return (
                    <span key={key} className="about-organization-icon" aria-hidden="true" title={organization.label}>
                        <img src={organization.src} alt="" />
                    </span>
                );
            }
        });
        return plugins;
    }, [enableLightbox, imageSizes, lightboxMedia, locale, openImage, organizationIcons, t]);
    const [isOutlineReady, setIsOutlineReady] = useState(false);
    const [mobileOutlineId, setMobileOutlineId] = useState(items[0]?.id ?? '');

    useEffect(() => {
        const headings = contentRef.current?.querySelectorAll('h1,h2,h3,h4,h5,h6');
        headings?.forEach((heading, index) => {
            const item = allItems[index];
            if (item) heading.id = item.id;
        });
        setIsOutlineReady(true);

        // The browser looks for the section in a link such as /about/#education before the headings have ids, so go there now.
        // After a reload or a step back, it restores the position by itself.
        const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
        if (window.location.hash && navigation?.type === 'navigate') {
            document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
        }
    }, [allItems]);

    const navigateToOutline = (id: string) => {
        setMobileOutlineId(id);
        const target = document.getElementById(id);
        if (!target) return;
        window.history.replaceState(null, '', `#${id}`);
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    };

    return (
        <>
            {items.length > 0 && (
                <VStack width="100%" className="document-outline-mobile">
                    <Selector
                        label={t.onThisPage}
                        options={items.map((item) => ({ value: item.id, label: item.label }))}
                        value={mobileOutlineId || items[0]?.id}
                        onChange={navigateToOutline}
                        size="md"
                        width="100%"
                    />
                </VStack>
            )}
            <HStack width="100%" gap={8} vAlign="start">
                <VStack ref={contentRef} gap={6} className="document-markdown">
                    {sections.map((section, index) => {
                        const markdown = (
                            <Markdown
                                headingLevelStart={1}
                                autolink="gfm"
                                inlinePlugins={inlinePlugins}
                                components={publicationActions ? { link: PublicationLink } : undefined}
                                sources={sources}
                            >
                                {section.content}
                            </Markdown>
                        );

                        return (
                            <Fragment key={section.sectionIndex ?? `preamble-${index}`}>
                                {Boolean(section.sectionIndex) && <Divider />}
                                {markdown}
                            </Fragment>
                        );
                    })}
                </VStack>
                {items.length > 0 && (
                    <VStack as="aside" gap={2} className="document-outline">
                        <Text type="label">{t.onThisPage}</Text>
                        {isOutlineReady && <Outline items={items} density="compact" label={t.onThisPage} />}
                    </VStack>
                )}
            </HStack>
            {enableLightbox && lightbox}
        </>
    );
}
