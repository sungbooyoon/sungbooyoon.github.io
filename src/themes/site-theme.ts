import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

// The neutral theme asks for "Figtree", but the variable font package registers "Figtree Variable".
// Figtree has no Korean letters. They come from "Site Korean", which is cut from the font of the Korean infographics.
const fontFamily = '"Figtree Variable", Figtree, "Site Korean", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const siteTheme = defineTheme({
    name: 'site',
    extends: neutralTheme,
    tokens: {
        '--font-family-body': fontFamily,
        '--font-family-heading': fontFamily
    }
});
