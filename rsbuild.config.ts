import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSvgr } from '@rsbuild/plugin-svgr';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [pluginReact(), pluginSvgr()],
  html: {
    title: 'AI Portal - 统一管控后台',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  output: {
    filename: {
      js: '[name].[contenthash:8].js',
      css: '[name].[contenthash:8].css',
    },
    sourceMap: {
      js: process.env.NODE_ENV === 'production' ? false : 'cheap-module-source-map',
      css: false,
    },
    polyfill: 'usage',
  },
  performance: {
    buildCache: true,
    chunkSplit: {
      strategy: 'split-by-experience',
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
