import { Markdown } from '@astryxdesign/core/Markdown';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Heading, Text } from '@astryxdesign/core/Text';
import type { ReactNode } from 'react';

type PageStackProps = {
    children: ReactNode;
    gap?: 8 | 10;
    /** Keep everything as narrow as the text, which Astryx Markdown limits to 680 px. */
    isTextWidth?: boolean;
};

type PageHeaderProps = {
    title: string;
    description?: string;
    meta?: string;
    children?: ReactNode;
};

type ArticleSurfaceProps = {
    children: ReactNode;
};

type ArticleActionsProps = {
    children: ReactNode;
    align?: 'start' | 'end' | 'between';
};

export function PageStack({ children, gap = 10, isTextWidth = false }: PageStackProps) {
    return (
        <VStack width={isTextWidth ? 'min(100%, 42.5rem)' : '100%'} gap={gap}>
            {children}
        </VStack>
    );
}

export function PageHeader({ title, description, meta, children }: PageHeaderProps) {
    return (
        <VStack as="header" width="100%" gap={3}>
            <Heading level={1}>{title}</Heading>
            {description && (
                <Text as="p" type="large" color="secondary">
                    {description}
                </Text>
            )}
            {meta && (
                <Text as="p" type="supporting" color="secondary">
                    {meta}
                </Text>
            )}
            {children}
        </VStack>
    );
}

export function ArticleSurface({ children }: ArticleSurfaceProps) {
    return (
        <VStack as="article" width="100%" gap={8}>
            {children}
        </VStack>
    );
}

export function MarkdownBody({ content }: { content: string }) {
    return (
        <Markdown headingLevelStart={1} autolink="gfm">
            {content}
        </Markdown>
    );
}

export function ArticleActions({ children, align = 'between' }: ArticleActionsProps) {
    return (
        <HStack as="footer" width="100%" gap={4} wrap="wrap" hAlign={align} vAlign="center">
            {children}
        </HStack>
    );
}
