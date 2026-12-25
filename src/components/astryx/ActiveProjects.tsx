import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Button } from '@astryxdesign/core/Button';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

type ActiveProjectEntry = {
    title: string;
    description?: string;
    period: string;
    href: string;
    imageSrc?: string;
    imageAlt: string;
};

type ActiveProjectsProps = {
    entries: ActiveProjectEntry[];
};

export default function ActiveProjects({ entries }: ActiveProjectsProps) {
    return (
        <VStack as="section" width="100%" gap={4}>
            <HStack width="100%" hAlign="between" vAlign="center" gap={4}>
                <Heading level={2}>Active projects</Heading>
                <Button
                    label="View all projects"
                    href="/projects"
                    variant="ghost"
                    size="md"
                    endContent={<Icon icon="chevronRight" size="sm" color="inherit" />}
                >
                    View all<span className="wide-only"> projects</span>
                </Button>
            </HStack>
            <Grid columns={{ minWidth: 280, repeat: 'fit' }} gap={4} width="100%">
                {entries.map((entry) => (
                    <ClickableCard
                        key={entry.href}
                        label={`Open project: ${entry.title}`}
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
                                    <Text type="label">View project</Text>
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
