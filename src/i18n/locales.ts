export const locales = ['en', 'ko'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function toLocale(value?: string): Locale {
    return locales.find((locale) => locale === value) ?? defaultLocale;
}

/** English pages are at the root of the site and Korean pages under /ko. Links to other sites stay as they are. */
export function localizePath(path: string, locale: Locale) {
    if (locale === defaultLocale || !path.startsWith('/')) return path;
    return `/${locale}${path}`;
}

/** The address of the same page in the given language. */
export function switchLocale(pathname: string, locale: Locale) {
    const path = pathname.replace(/^\/ko(?=\/|$)/, '') || '/';
    return localizePath(path, locale);
}
