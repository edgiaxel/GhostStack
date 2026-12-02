// Renders scripts/media/thumbnail.html to docs/media/thumbnail.png (1280x720, the YouTube size).
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(pathToFileURL(path.join(here, 'thumbnail.html')).href);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: path.join(here, '../../docs/media/thumbnail.png') });
await browser.close();
