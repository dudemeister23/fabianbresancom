# Fabian Bresan personal website

React, TypeScript, and Vite website for fabianbresan.com.

## Development

Run `npm ci`, then `npm run dev`. The development server binds to 127.0.0.1:3000. No API key is required.

## Validation

Run `npm run build` and `npx tsc --noEmit`.

## Publishing

The site is served by GitHub Pages from the gh-pages branch. After reviewing and authorizing a release, `npm run deploy` builds and publishes the dist directory. The custom domain is retained through public/CNAME.
