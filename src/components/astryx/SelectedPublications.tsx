import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Grid } from '@astryxdesign/core/Grid';
import { Icon } from '@astryxdesign/core/Icon';
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';

type PublicationEntry = {
    title: string;
    venue: string;
    year: number;
    doi: string;
    imageSrc: string;
    imageAlt: string;
    badges?: readonly ('Best Paper' | "Editor's Choice" | 'Invited to Special Issue')[];
};

type SelectedPublicationsProps = {
    entries: PublicationEntry[];
};

export default function SelectedPublications({ entries }: SelectedPublicationsProps) {
    return (
        <VStack as="section" width="100%" gap={4}>
            <HStack width="100%" hAlign="between" vAlign="center" gap={4}>
                <Heading level={2}>Selected publications</Heading>
                <Button
                    label="View all publications"
                    href="/publications"
                    variant="ghost"
                    size="md"
                    endContent={<Icon icon="chevronRight" size="sm" color="inherit" />}
                >
                    View all<span className="wide-only"> publications</span>
                </Button>
            </HStack>
            <Grid columns={{ minWidth: 280, repeat: 'fit' }} gap={4} width="100%">
                {entries.map((entry) => (
                    <ClickableCard
                        key={entry.doi}
                        label={`Open publication: ${entry.title}`}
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
                                                label={badge}
                                                variant={badge === 'Best Paper' ? 'yellow' : badge === "Editor's Choice" ? 'red' : 'blue'}
                                            />
                                        ))}
                                    </HStack>
                                </VStack>
                                <HStack gap={1} vAlign="center">
                                    <Text type="label">Open DOI</Text>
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
