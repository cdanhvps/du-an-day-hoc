// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.build/config
export default defineConfig({
  site: 'https://cdanhvps.github.io',
  base: process.env.GITHUB_ACTIONS ? '/du-an-day-hoc' : '/',
  site: 'https://cdanhvps.github.io',
  base: process.env.GITHUB_ACTIONS ? '/du-an-day-hoc' : '/',
  vite: {
    plugins: [tailwindcss()]
  },
  
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  
});