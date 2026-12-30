import { slugify } from './common-utils';

export type PublicationBadge = 'Best Paper' | "Editor's Choice" | 'Invited to Special Issue';

export type PublicationEntry = {
    id: string;
    year: number;
    authors: string;
    title: string;
    venue: string;
    type: 'Journal' | 'Conference' | 'Preprint' | 'Article';
    doi?: string;
    link?: string;
    video?: string;
    badges: PublicationBadge[];
    /** Name to show in place of “Best Paper”. */
    awardName?: string;
    /** Other text that finds this entry, such as its title in another language. */
    keywords?: string[];
};

export type PublicationPageData = {
    intro: string;
    entries: PublicationEntry[];
};

const badgePattern = /\{\{badge:(Best Paper|Editor's Choice|Invited to Special Issue)\}\}/g;
const actionPattern = /\[(DOI|Link|Video)\]\(([^)]+)\)/g;
const conferencePattern = /\b(conference|workshop|isarc|proceedings)\b/i;
const preprintPattern = /\b(preprint|ssrn)\b/i;
const invitedArticlePattern = /\binvited article\b/i;

function stripMarkdown(value: string) {
    return value.replace(/\*+/g, '').replace(/\s+/g, ' ').trim();
}

function createEntry(raw: string, fallbackYear: number): PublicationEntry {
    const badges = [...raw.matchAll(badgePattern)].map((match) => match[1] as PublicationBadge);
    const actions = Object.fromEntries([...raw.matchAll(actionPattern)].map((match) => [match[1].toLowerCase(), match[2]]));
    const citation = raw.replace(badgePattern, '').replace(actionPattern, '').replace(/\s+/g, ' ').trim();
    const citationMatch = citation.match(/^(.*?)\s+\((\d{4})\)\.\s+([\s\S]+)$/);
    const authors = (citationMatch?.[1]?.trim() ?? '').replace(/,?\s*&\s*/g, ', ');
    const year = Number(citationMatch?.[2] ?? fallbackYear);
    const body = citationMatch?.[3]?.trim() ?? citation;
    const titleAndVenue = body.match(/^(.*?)\.\s+((?:In\s+)?\*[\s\S]+)$/);
    const title = stripMarkdown(titleAndVenue?.[1] ?? body);
    const venue = stripMarkdown(titleAndVenue?.[2] ?? '');
    const type = preprintPattern.test(venue)
        ? 'Preprint'
        : invitedArticlePattern.test(venue)
          ? 'Article'
          : titleAndVenue?.[2]?.startsWith('In ') || conferencePattern.test(venue)
            ? 'Conference'
            : 'Journal';

    return {
        id: slugify(title),
        year,
        authors,
        title,
        venue,
        type,
        doi: actions.doi,
        link: actions.link,
        video: actions.video,
        badges
    };
}

export function parsePublicationsMarkdown(content: string): PublicationPageData {
    const lines = content.split(/\r?\n/);
    const firstYearHeading = lines.findIndex((line) => /^##\s+\d{4}\s*$/.test(line));
    const intro = lines
        .slice(0, firstYearHeading < 0 ? lines.length : firstYearHeading)
        .join('\n')
        .trim();
    const entries: PublicationEntry[] = [];
    let currentYear = new Date().getFullYear();
    let currentItem: string[] = [];

    const commitItem = () => {
        if (currentItem.length === 0) return;
        const entry = createEntry(currentItem.join(' '), currentYear);
        // The id is also the anchor on the page, so tell entries with the same title apart.
        const sameTitleCount = entries.filter(({ title }) => title === entry.title).length;
        entries.push(sameTitleCount > 0 ? { ...entry, id: `${entry.id}-${sameTitleCount + 1}` } : entry);
        currentItem = [];
    };

    lines.slice(Math.max(firstYearHeading, 0)).forEach((line) => {
        const yearMatch = line.match(/^##\s+(\d{4})\s*$/);
        if (yearMatch) {
            commitItem();
            currentYear = Number(yearMatch[1]);
            return;
        }

        if (line.startsWith('- ')) {
            commitItem();
            currentItem = [line.slice(2).trim()];
            return;
        }

        if (currentItem.length > 0 && line.trim()) currentItem.push(line.trim());
    });
    commitItem();

    return { intro, entries };
}
