import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { useState } from 'react';

type CopyButtonProps = {
    value: string;
};

export default function CopyButton({ value }: CopyButtonProps) {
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

    const label = status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy unavailable' : 'Share';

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
                    <span data-active={!isCopied}>Share</span>
                    <span data-active={isCopied}>Copied</span>
                </span>
            )}
        </Button>
    );
}
