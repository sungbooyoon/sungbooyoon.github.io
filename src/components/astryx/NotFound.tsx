import { Button } from '@astryxdesign/core/Button';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { localizePath, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';

export default function NotFound({ locale }: { locale: Locale }) {
    const t = ui[locale];

    return (
        <EmptyState
            title={t.notFound}
            description={t.notFoundReason}
            headingLevel={1}
            actions={
                <>
                    <Button label={t.goHome} href={localizePath('/', locale)} variant="primary" />
                    <Button label={t.publicationsTitle} href={localizePath('/publications', locale)} variant="secondary" />
                    <Button label={t.projectsTitle} href={localizePath('/projects', locale)} variant="secondary" />
                </>
            }
        />
    );
}
