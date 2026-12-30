import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';

type ViewAllButtonProps = {
    label: string;
    /** The part of the label that phones show. */
    shortLabel: string;
    href: string;
};

export default function ViewAllButton({ label, shortLabel, href }: ViewAllButtonProps) {
    const [before, after] = label.split(shortLabel);
    return (
        <Button label={label} href={href} variant="ghost" size="md" endContent={<Icon icon="chevronRight" size="sm" color="inherit" />}>
            {before && <span className="wide-only">{before}</span>}
            {shortLabel}
            {after && <span className="wide-only">{after}</span>}
        </Button>
    );
}
