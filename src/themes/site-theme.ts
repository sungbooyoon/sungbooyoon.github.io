import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

// The neutral theme asks for "Figtree", but the variable font package registers "Figtree Variable".
const figtree = '"Figtree Variable", Figtree, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const siteTheme = defineTheme({
    name: 'site',
    extends: neutralTheme,
    tokens: {
        '--font-family-body': figtree,
        '--font-family-heading': figtree
    }
});
