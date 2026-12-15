// After `vite build`, put the pre-rendered page HTML into dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const file = resolve('dist/index.html');
const page = readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';
if (!page.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html');
writeFileSync(file, page.replace(marker, `<div id="root">${render()}</div>`));
rmSync(resolve('dist-ssr'), { recursive: true, force: true });
console.log('prerender: dist/index.html now contains the full page HTML');
