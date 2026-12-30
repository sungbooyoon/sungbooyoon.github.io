import { Badge } from '@astryxdesign/core/Badge';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';
import { slugify } from '../../utils/common-utils';

type ProjectMetadataProps = {
    locale: Locale;
    status: 'Active' | 'Completed';
    tags: string[];
    period: string;
    role: string;
};

function Separator() {
    return (
        <Text aria-hidden="true" color="secondary">
            ・
        </Text>
    );
}

export default function ProjectMetadata({ locale, status, tags, period, role }: ProjectMetadataProps) {
    const t = ui[locale];

    return (
        <VStack gap={3} aria-label={t.projectMetadata}>
            <HStack gap={1.5} wrap="wrap" vAlign="center">
                <Text type="supporting" color="secondary">
                    {role}
                </Text>
                <Separator />
                <Badge label={t.status[status]} variant={status === 'Active' ? 'success' : 'neutral'} />
                <Separator />
                <Text type="supporting" color="secondary">
                    {period}
                </Text>
            </HStack>
            {tags.length > 0 && (
                <HStack gap={1} wrap="wrap" vAlign="center">
                    {tags.map((tag) => (
                        <Token key={tag} label={t.tags[tag] ?? tag} href={localizePath(`/tags/${slugify(tag)}`, locale)} size="sm" />
                    ))}
                </HStack>
            )}
        </VStack>
    );
}
