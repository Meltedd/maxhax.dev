import { defineConfig, envField, fontProviders } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import vercel from '@astrojs/vercel'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://maxhax.dev',
  trailingSlash: 'never',
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  adapter: vercel(),
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: satteri({ features: { smartPunctuation: false } }),
    shikiConfig: {
      theme: 'gruvbox-light-soft',
      transformers: [
        {
          // Remove Shiki's inline background and text color
          pre(node) {
            delete node.properties.style
          },
        },
      ],
    },
  },
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'EB Garamond',
      cssVariable: '--serif',
      weights: ['400 800'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      display: 'block',
      fallbacks: ['Times New Roman', 'serif'],
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--sans',
      display: 'swap',
      options: {
        variants: [{ weight: 'normal', style: 'normal', src: ['./src/fonts/InterVariable.woff2'] }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Iosevka',
      cssVariable: '--mono',
      display: 'swap',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { weight: 'normal', style: 'normal', src: ['./src/fonts/IosevkaFixedCurly-ExtendedMedium.woff2'] },
        ],
      },
    },
  ],
})
