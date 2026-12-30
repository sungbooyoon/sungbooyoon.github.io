import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import publicationsKo from '../data/publications.ko';
import siteConfig from '../data/site-config';
import siteConfigKo from '../data/site-config.ko';
import { sortItemsByDateDesc } from '../utils/data-utils';
import type { PublicationEntry } from '../utils/publication-utils';
import type { Locale } from './locales';

// Dates, photos, tags, and links come from the English version. Text that has no translation stays in English.

export function getSiteConfig(locale: Locale) {
    return locale === 'ko' ? siteConfigKo : siteConfig;
}

export async function localizePage(page: CollectionEntry<'pages'>, locale: Locale): Promise<CollectionEntry<'pages'>> {
    const translation = locale === 'ko' ? await getEntry('pagesKo', page.id) : undefined;
    if (!translation) return page;

    const { title, description, imageAlt } = translation.data;
    const seo = page.data.seo;
    return {
        ...page,
        body: translation.body || page.body,
        data: { title, seo: { pageType: 'website', ...seo, title, description, image: seo?.image && { ...seo.image, alt: imageAlt } } }
    };
}

export async function localizeProject(project: CollectionEntry<'projects'>, locale: Locale): Promise<CollectionEntry<'projects'>> {
    const translation = locale === 'ko' ? await getEntry('projectsKo', project.id) : undefined;
    if (!translation) return project;

    const { coverAlt, sources, ...text } = translation.data;
    const { cover, seo } = project.data;
    return {
        ...project,
        body: translation.body,
        data: {
            ...project.data,
            ...text,
            sources: sources ?? project.data.sources,
            cover: cover && { ...cover, alt: coverAlt },
            seo: seo && { ...seo, image: seo.image && { ...seo.image, alt: coverAlt } }
        }
    };
}

/** All projects, newest first. */
export async function getProjects(locale: Locale) {
    const projects = (await getCollection('projects')).sort(sortItemsByDateDesc);
    return Promise.all(projects.map((project) => localizeProject(project, locale)));
}

export function localizePublication(entry: PublicationEntry, locale: Locale): PublicationEntry {
    if (locale !== 'ko') return entry;

    const translation = publicationsKo[entry.id];
    if (translation) return { ...entry, ...translation, keywords: [entry.title, entry.authors, entry.venue] };
    return { ...entry, venue: entry.venue.replace('Poster presentation', '포스터 발표').replace('Invited article (non-refereed)', '초청 기고(비심사)') };
}
