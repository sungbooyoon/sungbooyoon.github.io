import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import siteConfig from './src/data/site-config';

// https://astro.build/config
export default defineConfig({
    site: siteConfig.website,
    base: '/',
    // Addresses from the previous site that still appear in search results.
    redirects: {
        '/experience': '/about/',
        '/projects/work-at-height': '/projects/project-work-at-height/',
        '/publications/intelligent-robots-in-construction': '/publications/',
        '/publications/interpreting-spatial-instructions-for-effective-human-robot-communication-in-construction-environments': '/publications/',
        '/publications/measuring-the-impact-of-supply-network-topology-on-the-material-delivery-robustness-in-construction-projects': '/publications/',
        '/publications/a-taxonomy-of-extended-reality-for-human-robot-interaction-in-construction-based-on-a-systematic-literature-review': '/publications/'
    },
    // English pages are at the root and Korean pages under /ko.
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'ko']
    },
    integrations: [
        mdx(),
        react(),
        sitemap({
            filter: (page) => !page.endsWith('/404/'),
            i18n: { defaultLocale: 'en', locales: { en: 'en', ko: 'ko' } }
        })
    ]
});
