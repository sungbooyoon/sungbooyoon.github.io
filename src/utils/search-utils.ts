import { parseOutlineFromMarkdown } from '@astryxdesign/core/Outline';
import { getCollection, getEntry } from 'astro:content';
import siteConfig from '../data/site-config';
import { parsePublicationsMarkdown } from './publication-utils';

export type SearchLink = {
    text: string;
    href: string;
    group: string;
    /** Other text that finds this link. */
    keywords?: string[];
    /** Left out of the list shown before the visitor types. */
    isSearchOnly?: boolean;
};

function toPlainText(markdown: string) {
    return markdown
        .replace(/\{\{organization:[^}]+\}\}/g, '')
        .replace(/\{\{badge:([^}]+)\}\}/g, '$1')
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[#*]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export async function getSearchLinks(): Promise<SearchLink[]> {
    const { headerNavLinks = [], footerNavLinks = [] } = siteConfig;
    const [projects, about, publications] = await Promise.all([getCollection('projects'), getEntry('pages', 'about'), getEntry('pages', 'publications')]);

    const otherPages = footerNavLinks.filter((link) => !headerNavLinks.some(({ href }) => href === link.href));
    const aboutSections = (about?.body ?? '').split(/^## /m).slice(1);
    const aboutHeadings = parseOutlineFromMarkdown(about?.body ?? '').filter(({ level }) => level === 2);

    return [
        ...headerNavLinks.map((link) => ({ ...link, group: 'Navigation' })),
        ...otherPages.map((link) => ({ ...link, group: 'Navigation', isSearchOnly: true })),
        ...projects.map(({ id, data }) => ({
            text: data.title,
            href: data.externalUrl ?? `/projects/${id}/`,
            group: 'Projects',
            keywords: [data.description ?? '', ...data.tags, ...data.sources.map(({ title }) => title)]
        })),
        ...parsePublicationsMarkdown(publications?.body ?? '').entries.map(({ id, title, authors, venue, year }) => ({
            text: title,
            href: `/publications/#${id}`,
            group: 'Publications',
            keywords: [`${authors} ${venue} ${year}`],
            isSearchOnly: true
        })),
        ...aboutHeadings.map(({ id, label }, index) => ({
            text: label,
            href: `/about/#${id}`,
            group: 'About',
            keywords: [toPlainText(aboutSections[index])],
            isSearchOnly: true
        }))
    ];
}
