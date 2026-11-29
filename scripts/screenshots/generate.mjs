#!/usr/bin/env node
// Regenerates the README images in images/readme/ from scenes.mjs, in light
// and dark theme, by rendering dist/bar-card.js in headless Chrome.
//
//   npm run build && npm run screenshots
//   npm run screenshots -- hero anatomy      # only these scenes
//
// Uses an installed Chrome/Chromium (puppeteer-core). Override the path with
// CHROME_PATH if it isn't in the default macOS location.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { scenes } from './scenes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const outDir = path.join(root, 'images/readme');
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const routes = {
  '/': path.join(here, 'harness.html'),
  '/favicon.ico': null,
  '/bar-card.js': path.join(root, 'dist/bar-card.js'),
  '/mdi.js': path.join(root, 'node_modules/@mdi/js/mdi.js'),
};
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' };

function serve(req, res) {
  const url = new URL(req.url, 'http://x').pathname;
  if (url === '/favicon.ico') {
    res.statusCode = 204;
    return res.end();
  }
  const file = routes[url] || (url.startsWith('/fonts/') ? path.join(root, 'node_modules/@fontsource/roboto', url.slice(7)) : null);
  if (!file || !fs.existsSync(file)) {
    res.statusCode = 404;
    return res.end();
  }
  res.setHeader('content-type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}

// Draws labelled leader lines for each annotated element of the first card.
function annotate(annotations) {
  const card = document.querySelector('bar-card');
  const stage = document.getElementById('stage');
  const stageBox = stage.getBoundingClientRect();
  const svgNs = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNs, 'svg');
  svg.id = 'annotations';
  svg.setAttribute('width', stageBox.width);
  svg.setAttribute('height', stageBox.height);
  stage.style.position = 'relative';
  stage.appendChild(svg);
  const style = getComputedStyle(document.documentElement);
  const text = style.getPropertyValue('--primary-text-color');
  const muted = style.getPropertyValue('--secondary-text-color');
  const cardBox = card.getBoundingClientRect();
  for (const [selector, label, cssName, side, row = 0] of annotations) {
    const el = card.shadowRoot.querySelector(selector);
    if (!el) throw new Error('annotation target not found: ' + selector);
    // The indicator fades out 2s after a change; show it as it looks right after one.
    if (selector === 'bar-card-indicator') {
      el.style.animation = 'none';
      el.style.opacity = '1';
    }
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2 - stageBox.left;
    const yEdge = (side === 'above' ? r.top : r.bottom) - stageBox.top;
    const offset = 34 + row * 42;
    const yLabel = (side === 'above' ? cardBox.top - offset : cardBox.bottom + offset - 4) - stageBox.top;
    const line = document.createElementNS(svgNs, 'line');
    Object.entries({ x1: x, y1: yEdge, x2: x, y2: side === 'above' ? yLabel + 6 : yLabel - 18, stroke: muted, 'stroke-width': 1, 'stroke-dasharray': '3 3' })
      .forEach(([k, v]) => line.setAttribute(k, v));
    svg.appendChild(line);
    const dot = document.createElementNS(svgNs, 'circle');
    Object.entries({ cx: x, cy: yEdge, r: 2.5, fill: muted }).forEach(([k, v]) => dot.setAttribute(k, v));
    svg.appendChild(dot);
    const t = document.createElementNS(svgNs, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', side === 'above' ? yLabel - 8 : yLabel);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-size', '13');
    t.setAttribute('font-weight', '500');
    t.setAttribute('fill', text);
    t.textContent = label;
    const sub = document.createElementNS(svgNs, 'tspan');
    sub.setAttribute('x', x);
    sub.setAttribute('dy', '15');
    sub.setAttribute('font-size', '11');
    sub.setAttribute('font-weight', '400');
    sub.setAttribute('font-family', 'ui-monospace, Menlo, monospace');
    sub.setAttribute('fill', muted);
    sub.textContent = cssName;
    t.appendChild(sub);
    svg.appendChild(t);
  }
}

const only = process.argv.slice(2);
const selected = only.length ? scenes.filter((s) => only.includes(s.name)) : scenes;
if (!selected.length) throw new Error('no matching scenes: ' + only.join(', '));
if (!fs.existsSync(routes['/bar-card.js'])) throw new Error('dist/bar-card.js missing - run npm run build first');
fs.mkdirSync(outDir, { recursive: true });

const server = http.createServer(serve);
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
let failed = false;
try {
  for (const scene of selected) {
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      await page.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 2 });
      await page.goto(base);
      await page.evaluate((t, pad) => {
        document.documentElement.dataset.theme = t;
        if (pad) {
          const stage = document.getElementById('stage');
          stage.style.paddingTop = pad.top + 'px';
          stage.style.paddingBottom = pad.bottom + 'px';
        }
      }, theme, scene.padding);
      await page.evaluate((sc) => window.renderScene(sc), scene);
      if (scene.annotations) await page.evaluate(annotate, scene.annotations);
      const stage = await page.$('#stage');
      const file = path.join(outDir, `${scene.name}-${theme}.png`);
      await stage.screenshot({ path: file, omitBackground: true });
      if (errors.length) {
        failed = true;
        console.error(`✗ ${scene.name} (${theme}): ${errors.join(' | ')}`);
      } else {
        console.log(`✓ ${path.relative(root, file)}`);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
