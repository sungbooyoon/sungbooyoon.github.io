import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { Selector } from '@astryxdesign/core/Selector';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Token } from '@astryxdesign/core/Token';
import { useMemo, useState } from 'react';
import { useResultsTransition } from '../../hooks/useResultsTransition';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import { slugify } from '../../utils/common-utils';

export type ProjectGridEntry = {
    title: string;
    description?: string;
    href: string;
    imageSrc?: string;
    imageAlt: string;
    isExternal?: boolean;
    status: 'Active' | 'Completed';
    tags: string[];
    endDate: string;
};

type ProjectGridProps = {
    locale: Locale;
    entries: ProjectGridEntry[];
};

export default function ProjectGrid({ locale, entries }: ProjectGridProps) {
    const t = ui[locale];
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('newest');
    const filteredEntries = useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase();
        const matches = entries.filter((entry) => {
            const searchableText = [entry.title, entry.description ?? '', ...entry.tags.flatMap((tag) => [tag, t.tags[tag] ?? ''])]
                .join(' ')
                .toLocaleLowerCase();
            return !normalizedQuery || searchableText.includes(normalizedQuery);
        });

        return [...matches].sort((a, b) => {
            if (sort === 'newest') return new Date(b.endDate).getTime() - new Date(a.endDate).getTime();
            if (sort === 'title-asc') return a.title.localeCompare(b.title, locale);
            if (sort === 'title-desc') return b.title.localeCompare(a.title, locale);
            return 0;
        });
    }, [entries, locale, query, sort, t]);

    const resultsRef = useResultsTransition(sort, '.media-card');

    return (
        <VStack width="100%" gap={4}>
            <HStack width="100%" gap={3} vAlign="end">
                <StackItem size="fill">
                    <TextInput
                        label={t.searchProjects}
                        isLabelHidden
                        placeholder={t.searchProjects}
                        value={query}
                        onChange={setQuery}
                        startIcon={<Icon icon="search" size="sm" color="secondary" />}
                        hasClear
                        width="100%"
                    />
                </StackItem>
                <Selector
                    label={t.sortProjects}
                    isLabelHidden
                    value={sort}
                    onChange={setSort}
                    options={[
                        { value: 'newest', label: t.newest },
                        { value: 'title-asc', label: t.titleAscending },
                        { value: 'title-desc', label: t.titleDescending }
                    ]}
                    size="md"
                />
            </HStack>

            <Text type="supporting" color="secondary">
                {t.projectCount(filteredEntries.length)}
            </Text>

            <VStack ref={resultsRef} width="100%">
                {filteredEntries.length > 0 ? (
                    <Grid columns={{ minWidth: 280, repeat: 'fill' }} gap={4} width="100%">
                        {filteredEntries.map((entry) => (
                            <ClickableCard
                                key={entry.href}
                                label={`${t.openProject}: ${entry.title}`}
                                href={entry.href}
                                target={entry.isExternal ? '_blank' : undefined}
                                variant="default"
                                padding={0}
                                height="100%"
                                className="media-card"
                            >
                                <VStack height="100%" gap={0}>
                                    {entry.imageSrc && (
                                        <AspectRatio ratio={16 / 9}>
                                            <img className="media-card-image" src={entry.imageSrc} alt={entry.imageAlt} loading="lazy" />
                                        </AspectRatio>
                                    )}
                                    <VStack gap={3} height="100%" className="media-card-body">
                                        <HStack gap={2} hAlign="between" vAlign="start">
                                            <Heading level={3} accessibilityLevel={2}>
                                                {entry.title}
                                            </Heading>
                                            <HStack gap={1} wrap="wrap" hAlign="end">
                                                {entry.isExternal && (
                                                    <Badge label={t.external} variant="blue" icon={<Icon icon="externalLink" size="sm" color="inherit" />} />
                                                )}
                                                <Badge label={t.status[entry.status]} variant={entry.status === 'Active' ? 'success' : 'neutral'} />
                                            </HStack>
                                        </HStack>
                                        {entry.description && (
                                            <StackItem size="fill">
                                                <Text as="p" type="body" color="secondary" maxLines={4}>
                                                    {entry.description}
                                                </Text>
                                            </StackItem>
                                        )}
                                        {entry.tags.length > 0 && (
                                            <HStack gap={1} wrap="wrap">
                                                {entry.tags.map((tag) => (
                                                    <Token
                                                        key={tag}
                                                        label={t.tags[tag] ?? tag}
                                                        href={localizePath(`/tags/${slugify(tag)}`, locale)}
                                                        size="sm"
                                                    />
                                                ))}
                                            </HStack>
                                        )}
                                        <HStack gap={1} vAlign="center">
                                            <Text type="label">{entry.isExternal ? t.openExternalProject : t.viewProject}</Text>
                                            <span className="media-card-cta-icon">
                                                <Icon icon={entry.isExternal ? 'externalLink' : 'chevronRight'} size="sm" color="inherit" />
                                            </span>
                                        </HStack>
                                    </VStack>
                                </VStack>
                            </ClickableCard>
                        ))}
                    </Grid>
                ) : (
                    <EmptyState title={t.noProjects} description={t.tryAnotherSearch} headingLevel={2} />
                )}
            </VStack>
        </VStack>
    );
}
