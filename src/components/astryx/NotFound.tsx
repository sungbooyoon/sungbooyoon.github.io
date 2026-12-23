import { Button } from '@astryxdesign/core/Button';
import { EmptyState } from '@astryxdesign/core/EmptyState';

export default function NotFound() {
    return (
        <EmptyState
            title="Page not found"
            description="This page may have moved when the site was redesigned."
            headingLevel={1}
            actions={
                <>
                    <Button label="Go to home" href="/" variant="primary" />
                    <Button label="Publications" href="/publications" variant="secondary" />
                    <Button label="Projects" href="/projects" variant="secondary" />
                </>
            }
        />
    );
}
