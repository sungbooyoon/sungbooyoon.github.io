import { Badge } from '@astryxdesign/core/Badge';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Timestamp } from '@astryxdesign/core/Timestamp';
import { Token } from '@astryxdesign/core/Token';
import { slugify } from '../../utils/common-utils';

type ProjectMetadataProps = {
    status: 'Active' | 'Completed';
    tags: string[];
    period: string;
    role: string;
    updatedAt: string;
};

function Separator() {
    return (
        <Text aria-hidden="true" color="secondary">
            ・
        </Text>
    );
}

export default function ProjectMetadata({ status, tags, period, role, updatedAt }: ProjectMetadataProps) {
    return (
        <VStack gap={3} aria-label="Project metadata">
            <HStack gap={1.5} wrap="wrap" hAlign="between" vAlign="center">
                <HStack gap={1.5} wrap="wrap" vAlign="center">
                    <Text type="supporting" color="secondary">
                        {role}
                    </Text>
                    <Separator />
                    <Badge label={status} variant={status === 'Active' ? 'success' : 'neutral'} />
                    <Separator />
                    <Text type="supporting" color="secondary">
                        {period}
                    </Text>
                </HStack>
                <HStack gap={1} vAlign="center">
                    <Text type="supporting" color="secondary">
                        Last updated
                    </Text>
                    <Timestamp value={updatedAt} format="date" hasTooltip={false} />
                </HStack>
            </HStack>
            {tags.length > 0 && (
                <HStack gap={1} wrap="wrap" vAlign="center">
                    {tags.map((tag) => (
                        <Token key={tag} label={tag} href={`/tags/${slugify(tag)}`} size="sm" />
                    ))}
                </HStack>
            )}
        </VStack>
    );
}
