import { parseOutlineFromMarkdown } from '@astryxdesign/core/Outline';
import { getImage } from 'astro:assets';

const imageModules = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*', {
    eager: true
});

export type ImageSizes = Record<string, { width: number; height: number }>;

const maxImageWidth = 1200;
const markdownImagePattern = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;

/** Anchors of the headings, in order. Astryx makes them from Latin letters, so translated pages use the anchors of the English page. */
export function getHeadingIds(markdown = '') {
    return parseOutlineFromMarkdown(markdown).map(({ id }) => id);
}

/** Optimize local images. Their sizes come along, so the page can reserve the space before they load. */
export async function prepareAstryxMarkdown(markdown = '') {
    const localSources = [...markdown.matchAll(markdownImagePattern)].map((match) => match[2]).filter((source) => source.startsWith('.'));
    const sourceMap = new Map<string, string>();
    const imageSizes: ImageSizes = {};

    await Promise.all(
        [...new Set(localSources)].map(async (source) => {
            const fileName = source.split('/').at(-1);
            const imageModule = Object.entries(imageModules).find(([path]) => path.endsWith(`/${fileName}`));
            if (!imageModule) return;

            const image = imageModule[1].default;
            const width = Math.min(image.width, maxImageWidth);
            const optimized = await getImage({
                src: image,
                width,
                format: 'webp',
                fit: 'inside'
            });
            sourceMap.set(source, optimized.src);
            imageSizes[optimized.src] = { width, height: Math.round((width * image.height) / image.width) };
        })
    );

    const content = markdown.replace(markdownImagePattern, (match, alt: string, source: string) => {
        const resolvedSource = sourceMap.get(source);
        return resolvedSource ? `![${alt}](${resolvedSource})` : match;
    });

    return { content, imageSizes };
}
