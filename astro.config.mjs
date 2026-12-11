// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import starlight from '@astrojs/starlight';
// import cloudflare from '@astrojs/cloudflare';  <-- Metti due barre qui

export default defineConfig({
    // Indirizzo pubblico del sito: serve a sitemap, indirizzi canonici e lingue alternative.
    site: 'https://fasorica.org',
    markdown: {
        processor: unified({
            remarkPlugins: [remarkMath],
            rehypePlugins: [rehypeKatex],
        }),
    },
    // DISATTIVIAMO TEMPORANEAMENTE L'ADATTATORE CLOUDFLARE
    // adapter: cloudflare({
    //     prerenderEnvironment: 'node',
    // }),
    integrations: [
        starlight({
            title: 'Fasorica',
            description: 'Lezioni, appunti e strumenti interattivi per capire l’elettronica e le materie affini.',
            head: [
                { tag: 'meta', attrs: { property: 'og:image', content: 'https://fasorica.org/og-image.png' } },
                { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
                { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
                { tag: 'meta', attrs: {name: 'color-scheme', content: 'light dark',},},
                { tag: 'link',attrs: {rel: 'icon', type: 'image/png', href: '/favicon-144.png',},},
            ],

            components: {
                Header: './src/components/CustomHeader.astro',
                ThemeProvider: './src/components/starlight/ThemeProvider.astro',
                Sidebar: './src/components/starlight/Sidebar.astro',
                PageSidebar: './src/components/starlight/PageSidebar.astro',
                PageTitle: './src/components/starlight/PageTitle.astro',
                Footer: './src/components/ContentFooter.astro',
            },

            customCss: [
                'katex/dist/katex.min.css',
                './src/styles/custom.css',
                './src/styles/lezione.css',
            ],
            defaultLocale: 'it',
            locales: {
                it: { label: 'Italiano' },
                en: { label: 'English' },
            },
        }),
    ],
});