import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { useState } from 'react';
import type { Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';

type CopyButtonProps = {
    locale: Locale;
    value: string;
};

export default function CopyButton({ locale, value }: CopyButtonProps) {
    const t = ui[locale];
    const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setStatus('copied');
        } catch {
            setStatus('failed');
        }
        window.setTimeout(() => setStatus('idle'), 2500);
    };

    const label = status === 'copied' ? t.copied : status === 'failed' ? t.copyUnavailable : t.share;

    const isCopied = status === 'copied';

    return (
        <Button
            label={label}
            variant="secondary"
            size="md"
            icon={
                <span className="state-swap">
                    <span data-active={!isCopied}>
                        <Icon icon="copy" size="sm" />
                    </span>
                    <span data-active={isCopied}>
                        <Icon icon="check" size="sm" />
                    </span>
                </span>
            }
            onClick={copy}
        >
            {status === 'failed' ? (
                label
            ) : (
                <span className="state-swap">
                    <span data-active={!isCopied}>{t.share}</span>
                    <span data-active={isCopied}>{t.copied}</span>
                </span>
            )}
        </Button>
    );
}
