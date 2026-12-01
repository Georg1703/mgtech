import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://mgtech.md',
  fonts: [
    { provider: fontProviders.google(), name: 'Manrope', cssVariable: '--font-sans', weights: ['400', '500', '700', '800'], subsets: ['latin', 'latin-ext', 'cyrillic'] },
  ],
});
