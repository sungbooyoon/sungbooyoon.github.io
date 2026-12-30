import { Markdown } from '@astryxdesign/core/Markdown';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { VStack } from '@astryxdesign/core/Stack';
import { Heading } from '@astryxdesign/core/Text';
import type { NewsItem } from '../../types';

type NewsListProps = {
    title: string;
    items: NewsItem[];
};

export default function NewsList({ title, items }: NewsListProps) {
    return (
        <VStack as="section" gap={4} width="100%">
            <Heading level={2} type="display-3">
                {title}
            </Heading>
            <MetadataList>
                {items.map((item) => (
                    <MetadataListItem key={`${item.date}-${item.text}`} label={item.date}>
                        <Markdown display="inline">{item.text}</Markdown>
                    </MetadataListItem>
                ))}
            </MetadataList>
        </VStack>
    );
}
