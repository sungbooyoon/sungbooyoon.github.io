import { parseOutlineFromMarkdown } from '@astryxdesign/core/Outline';
import { getCollection, getEntry } from 'astro:content';
import { getSiteConfig, localizePage, localizeProject, localizePublication } from '../i18n/content';
import { localizePath, type Locale } from '../i18n/locales';
import { ui } from '../i18n/ui';
import { getHeadingIds } from './markdown-utils';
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
        .replace(/\{\{badge:([^}|]+)\|?([^}]*)\}\}/g, '$1 $2')
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[#*]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export async function getSearchLinks(locale: Locale): Promise<SearchLink[]> {
    const { headerNavLinks = [], footerNavLinks = [] } = getSiteConfig(locale);
    const { searchGroups: groups, tags: tagNames } = ui[locale];
    const [projects, aboutPage, publicationsPage] = await Promise.all([
        getCollection('projects'),
        getEntry('pages', 'about'),
        getEntry('pages', 'publications')
    ]);
    const localizedProjects = await Promise.all(projects.map((project) => localizeProject(project, locale)));
    const publications = parsePublicationsMarkdown(publicationsPage?.body ?? '').entries.map((entry) => localizePublication(entry, locale));
    const about = (aboutPage && (await localizePage(aboutPage, locale)).body) ?? '';

    const otherPages = footerNavLinks.filter((link) => !headerNavLinks.some(({ href }) => href === link.href));
    const aboutSections = about.split(/^## /m).slice(1);
    const aboutHeadings = parseOutlineFromMarkdown(about)
        .map((heading, index) => ({ ...heading, id: getHeadingIds(aboutPage?.body)[index] }))
        .filter(({ level }) => level === 2);

    const links: SearchLink[] = [
        ...headerNavLinks.map((link) => ({ ...link, group: groups.navigation })),
        ...otherPages.map((link) => ({ ...link, group: groups.navigation, isSearchOnly: true })),
        ...localizedProjects.map(({ id, data }, index) => ({
            text: data.title,
            href: data.externalUrl ?? `/projects/${id}/`,
            group: groups.projects,
            keywords: [
                data.description ?? '',
                ...data.tags.flatMap((tag) => [tag, tagNames[tag] ?? '']),
                ...data.sources.map(({ title }) => title),
                projects[index].data.title
            ]
        })),
        ...publications.map(({ id, title, authors, venue, year, keywords = [] }) => ({
            text: title,
            href: `/publications/#${id}`,
            group: groups.publications,
            keywords: [`${authors} ${venue} ${year}`, ...keywords],
            isSearchOnly: true
        })),
        ...aboutHeadings.map(({ id, label }, index) => ({
            text: label,
            href: `/about/#${id}`,
            group: groups.about,
            keywords: [toPlainText(aboutSections[index])],
            isSearchOnly: true
        }))
    ];
    return links.map((link) => ({ ...link, href: localizePath(link.href, locale) }));
}
