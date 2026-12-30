import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import type { PublicationBadge } from '../../utils/publication-utils';
import ViewAllButton from './ViewAllButton';

type PublicationEntry = {
    title: string;
    venue: string;
    year: number;
    doi: string;
    imageSrc: string;
    imageAlt: string;
    badges?: readonly PublicationBadge[];
};

type SelectedPublicationsProps = {
    locale: Locale;
    entries: PublicationEntry[];
};

export default function SelectedPublications({ locale, entries }: SelectedPublicationsProps) {
    const t = ui[locale];

    return (
        <VStack as="section" width="100%" gap={4}>
            <HStack width="100%" hAlign="between" vAlign="center" gap={4}>
                <Heading level={2}>{t.selectedPublications}</Heading>
                <ViewAllButton label={t.viewAllPublications} shortLabel={t.viewAll} href={localizePath('/publications', locale)} />
            </HStack>
            <Grid columns={{ minWidth: 280, repeat: 'fit' }} gap={4} width="100%">
                {entries.map((entry) => (
                    <ClickableCard
                        key={entry.doi}
                        label={`${t.openPublication}: ${entry.title}`}
                        href={entry.doi}
                        target="_blank"
                        variant="default"
                        padding={0}
                        height="100%"
                        className="media-card"
                    >
                        <VStack height="100%" gap={0}>
                            <AspectRatio ratio={16 / 9}>
                                <img className="media-card-image" src={entry.imageSrc} alt={entry.imageAlt} loading="lazy" />
                            </AspectRatio>
                            <VStack gap={3} height="100%" className="media-card-body">
                                <StackItem size="fill">
                                    <Heading level={3}>{entry.title}</Heading>
                                </StackItem>
                                <VStack gap={1}>
                                    <Text as="p" type="body" size="sm" color="secondary">
                                        {entry.venue}
                                    </Text>
                                    <HStack gap={2} wrap="wrap" vAlign="center">
                                        <Text type="body" size="sm" color="secondary">
                                            {entry.year}
                                        </Text>
                                        {entry.badges?.map((badge) => (
                                            <Badge
                                                key={badge}
                                                label={t.badges[badge]}
                                                variant={badge === 'Best Paper' ? 'yellow' : badge === "Editor's Choice" ? 'red' : 'blue'}
                                            />
                                        ))}
                                    </HStack>
                                </VStack>
                                <HStack gap={1} vAlign="center">
                                    <Text type="label">{t.openDoi}</Text>
                                    <span className="media-card-cta-icon">
                                        <Icon icon="externalLink" size="sm" color="inherit" />
                                    </span>
                                </HStack>
                            </VStack>
                        </VStack>
                    </ClickableCard>
                ))}
            </Grid>
        </VStack>
    );
}
