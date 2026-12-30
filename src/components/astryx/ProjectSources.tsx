import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { Heading, Text } from '@astryxdesign/core/Text';

type ProjectSource = {
    title: string;
    url: string;
};

type ProjectSourcesProps = {
    title: string;
    sources: ProjectSource[];
};

export default function ProjectSources({ title, sources }: ProjectSourcesProps) {
    if (sources.length === 0) return null;

    return (
        <List hasDividers header={<Heading level={2}>{title}</Heading>}>
            {sources.map((source) => (
                <ListItem
                    key={source.url}
                    label={<Text>{source.title}</Text>}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    endContent={<Icon icon="externalLink" color="secondary" size="sm" />}
                />
            ))}
        </List>
    );
}
