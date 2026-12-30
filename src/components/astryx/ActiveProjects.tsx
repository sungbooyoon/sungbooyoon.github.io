import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import ViewAllButton from './ViewAllButton';

type ActiveProjectEntry = {
    title: string;
    description?: string;
    period: string;
    href: string;
    imageSrc?: string;
    imageAlt: string;
};

type ActiveProjectsProps = {
    locale: Locale;
    entries: ActiveProjectEntry[];
};

export default function ActiveProjects({ locale, entries }: ActiveProjectsProps) {
    const t = ui[locale];

    return (
        <VStack as="section" width="100%" gap={4}>
            <HStack width="100%" hAlign="between" vAlign="center" gap={4}>
                <Heading level={2}>{t.activeProjects}</Heading>
                <ViewAllButton label={t.viewAllProjects} shortLabel={t.viewAll} href={localizePath('/projects', locale)} />
            </HStack>
            <Grid columns={{ minWidth: 280, repeat: 'fit' }} gap={4} width="100%">
                {entries.map((entry) => (
                    <ClickableCard
                        key={entry.href}
                        label={`${t.openProject}: ${entry.title}`}
                        href={entry.href}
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
                                <Heading level={3}>{entry.title}</Heading>
                                <StackItem size="fill">
                                    {entry.description && (
                                        <Text as="p" type="body" color="secondary">
                                            {entry.description}
                                        </Text>
                                    )}
                                </StackItem>
                                <Text as="p" type="body" size="sm" color="secondary">
                                    {entry.period}
                                </Text>
                                <HStack gap={1} vAlign="center">
                                    <Text type="label">{t.viewProject}</Text>
                                    <span className="media-card-cta-icon">
                                        <Icon icon="chevronRight" size="sm" color="inherit" />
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
