import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { Markdown } from '@astryxdesign/core/Markdown';
import { Selector } from '@astryxdesign/core/Selector';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { ToggleButton, ToggleButtonGroup } from '@astryxdesign/core/ToggleButton';
import { LinkIcon, PlayCircleIcon } from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import { useResultsTransition } from '../../hooks/useResultsTransition';
import type { PublicationBadge, PublicationEntry } from '../../utils/publication-utils';

type PublicationLibraryProps = {
    intro: string;
    entries: PublicationEntry[];
};

type PublicationFilter = 'All' | 'Journal' | 'Conference' | 'Preprint' | 'Awarded' | 'With video';

const filters: PublicationFilter[] = ['All', 'Journal', 'Conference', 'Preprint', 'Awarded', 'With video'];

function AwardBadge({ badge }: { badge: PublicationBadge }) {
    return <Badge label={badge} variant={badge === 'Best Paper' ? 'yellow' : badge === "Editor's Choice" ? 'red' : 'blue'} />;
}

function PublicationAuthors({ authors }: { authors: string }) {
    return (
        <Text as="p" type="body" size="sm" color="secondary">
            {authors.split(/(Sungboo Yoon)/g).map((part, index) =>
                part === 'Sungboo Yoon' ? (
                    <Text key={`${part}-${index}`} type="body" size="sm" weight="bold" color="secondary">
                        {part}
                    </Text>
                ) : (
                    part
                )
            )}
        </Text>
    );
}

function PublicationItem({ entry }: { entry: PublicationEntry }) {
    return (
        <ListItem
            id={entry.id}
            className="publication-item"
            label={
                <VStack width="100%" gap={2}>
                    <VStack gap={1}>
                        <Heading level={3}>{entry.title}</Heading>
                        <PublicationAuthors authors={entry.authors} />
                        <Text as="p" type="body" size="sm" color="secondary">
                            {entry.venue}
                        </Text>
                    </VStack>
                    {entry.badges.length > 0 && (
                        <HStack gap={1} wrap="wrap">
                            {entry.badges.map((badge) => (
                                <AwardBadge key={badge} badge={badge} />
                            ))}
                        </HStack>
                    )}
                    {(entry.doi || entry.link || entry.video) && (
                        <HStack gap={2} wrap="wrap">
                            {entry.doi && (
                                <Button
                                    label="DOI"
                                    href={entry.doi}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="secondary"
                                    size="sm"
                                    icon={<Icon icon={LinkIcon} size="sm" color="inherit" />}
                                />
                            )}
                            {entry.link && (
                                <Button
                                    label="Link"
                                    href={entry.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="secondary"
                                    size="sm"
                                    icon={<Icon icon={LinkIcon} size="sm" color="inherit" />}
                                />
                            )}
                            {entry.video && (
                                <Button
                                    label="Video"
                                    href={entry.video}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="secondary"
                                    size="sm"
                                    icon={<Icon icon={PlayCircleIcon} size="sm" color="inherit" />}
                                />
                            )}
                        </HStack>
                    )}
                </VStack>
            }
        />
    );
}

export default function PublicationLibrary({ intro, entries }: PublicationLibraryProps) {
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState<PublicationFilter>('All');
    const [sort, setSort] = useState('newest');
    const visibleEntries = useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase();
        const filtered = entries.filter((entry) => {
            const isAwarded = entry.badges.some((badge) => badge === 'Best Paper' || badge === "Editor's Choice" || badge === 'Invited to Special Issue');
            const matchesFilter =
                filter === 'All' || entry.type === filter || (filter === 'Awarded' && isAwarded) || (filter === 'With video' && Boolean(entry.video));
            const searchableText = [entry.title, entry.authors, entry.venue, entry.year, ...entry.badges].join(' ').toLocaleLowerCase();
            return matchesFilter && (!normalizedQuery || searchableText.includes(normalizedQuery));
        });

        return [...filtered].sort((a, b) => {
            if (sort === 'oldest') return a.year - b.year;
            if (sort === 'title') return a.title.localeCompare(b.title);
            return b.year - a.year;
        });
    }, [entries, filter, query, sort]);

    const groups = useMemo(() => {
        if (sort === 'title') return [{ label: 'A–Z', entries: visibleEntries }];
        const grouped = new Map<number, PublicationEntry[]>();
        visibleEntries.forEach((entry) => grouped.set(entry.year, [...(grouped.get(entry.year) ?? []), entry]));
        return [...grouped].map(([year, groupedEntries]) => ({ label: String(year), entries: groupedEntries }));
    }, [sort, visibleEntries]);

    const resultsRef = useResultsTransition(`${filter}|${sort}`, 'h2, li');

    return (
        <VStack width="100%" gap={8}>
            {intro && (
                <Markdown headingLevelStart={2} autolink="gfm">
                    {intro}
                </Markdown>
            )}

            <VStack width="100%" gap={4}>
                <HStack width="100%" gap={3} vAlign="end">
                    <StackItem size="fill">
                        <TextInput
                            label="Search publications"
                            isLabelHidden
                            placeholder="Search publications"
                            value={query}
                            onChange={setQuery}
                            startIcon={<Icon icon="search" size="sm" color="secondary" />}
                            hasClear
                            width="100%"
                        />
                    </StackItem>
                    <Selector
                        label="Sort publications"
                        isLabelHidden
                        value={sort}
                        onChange={setSort}
                        options={[
                            { value: 'newest', label: 'Newest' },
                            { value: 'oldest', label: 'Oldest' },
                            { value: 'title', label: 'Title A–Z' }
                        ]}
                        size="md"
                    />
                </HStack>
                <ToggleButtonGroup label="Filter publications" value={filter} onChange={(option) => setFilter((option ?? 'All') as PublicationFilter)}>
                    {filters.map((option) => (
                        <ToggleButton key={option} label={option} value={option} />
                    ))}
                </ToggleButtonGroup>
            </VStack>

            <VStack ref={resultsRef} width="100%">
                {groups.length > 0 ? (
                    <VStack width="100%" gap={8}>
                        {groups.map((group) => (
                            <VStack as="section" width="100%" gap={3} key={group.label}>
                                <Heading level={2}>{group.label}</Heading>
                                <List density="spacious" hasDividers>
                                    {group.entries.map((entry) => (
                                        <PublicationItem key={entry.id} entry={entry} />
                                    ))}
                                </List>
                            </VStack>
                        ))}
                    </VStack>
                ) : (
                    <EmptyState title="No publications found" description="Try another search or filter." headingLevel={2} />
                )}
            </VStack>
        </VStack>
    );
}
