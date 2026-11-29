// Records the demo scenes of GhostStack with real clicks in a real browser (no mock data).
// Usage: node scripts/demo/record.mjs <scene|all>   Output: out/demo/clips/<scene>.webm
// Needs: the dev server on GS_PORT (default 5173) for local scenes; Ollama for scene "ai".
import { mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { chromium } from '@playwright/test';

const LOCAL = `http://127.0.0.1:${process.env.GS_PORT ?? 5173}`;
const DEPLOYED = process.env.GS_DEPLOY_URL ?? 'https://ghoststack-tau.vercel.app';
const OUT = 'out/demo/clips';
const SIZE = { width: 1600, height: 900 };

const CURSOR = `(() => {
  const d = document.createElement('div');
  d.id = '__cursor';
  d.style.cssText = 'position:fixed;left:0;top:0;width:28px;height:28px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);transition:transform 0s';
  d.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 2l7 19 3-8 8-3z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const ring = document.createElement('div');
  ring.style.cssText = 'position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #a78bfa;z-index:2147483646;pointer-events:none;opacity:0;';
  const attach = () => { document.documentElement.append(d, ring); };
  if (document.documentElement) attach(); else addEventListener('DOMContentLoaded', attach);
  addEventListener('mousemove', (e) => { d.style.transform = 'translate(' + (e.clientX - 3) + 'px,' + (e.clientY - 2) + 'px)'; }, true);
  addEventListener('mousedown', (e) => {
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
    ring.animate([{ opacity: 0.9, transform: 'scale(0.4)' }, { opacity: 0, transform: 'scale(1.3)' }], { duration: 450 });
  }, true);
})();`;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function glide(page, locator) {
  await locator.waitFor({ state: 'visible' });
  const box = await locator.boundingBox();
  if (!box) throw new Error('no box');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 28 });
  await wait(250);
}
async function click(page, locator, after = 600) {
  await glide(page, locator);
  await locator.click();
  await wait(after);
}
async function type(locator, text, delay = 45) {
  await locator.click();
  await locator.pressSequentially(text, { delay });
}

async function withScene(browser, name, base, fn, ctxOptions = {}) {
  const dir = `${OUT}/_${name}`;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const context = await browser.newContext({
    viewport: SIZE,
    recordVideo: { dir, size: SIZE },
    acceptDownloads: true,
    ...ctxOptions,
  });
  await context.addInitScript(CURSOR);
  const page = await context.newPage();
  page.setDefaultTimeout(30_000);
  await page.goto(`${base}/#/library`);
  await page.mouse.move(800, 450);
  await wait(900);
  try {
    await fn(page, context);
  } finally {
    await wait(600);
    await context.close();
    const file = readdirSync(dir).find((f) => f.endsWith('.webm'));
    if (file) renameSync(`${dir}/${file}`, `${OUT}/${name}.webm`);
    rmSync(dir, { recursive: true, force: true });
  }
}

const scenes = {
  // Hook: the live Vercel build, template, play it.
  async play(browser) {
    await withScene(browser, 'play', DEPLOYED, async (page) => {
      await click(page, page.getByRole('button', { name: 'Branching quiz' }), 1500);
      await page.getByRole('navigation', { name: 'Cards' }).waitFor();
      await click(page, page.getByRole('button', { name: 'Preview' }), 1200);
      const host = page.getByLabel('Application preview');
      await click(page, host.getByRole('button', { name: 'Begin' }), 900);
      await click(page, host.getByRole('button', { name: 'Lyon' }), 1400);
      await click(page, host.getByRole('button', { name: 'Try again' }), 700);
      await click(page, host.getByRole('button', { name: 'Paris' }), 2000);
    });
  },
  // Editor: select, inspector, blocks and GhostScript over one AST.
  async edit(browser) {
    await withScene(browser, 'edit', LOCAL, async (page) => {
      await click(page, page.getByRole('button', { name: 'Branching quiz' }), 1500);
      const nav = page.getByRole('navigation', { name: 'Cards' });
      await nav.waitFor();
      await click(
        page,
        nav.getByRole('listitem').filter({ hasText: 'Which city' }).locator('.gs-navigator-thumb').first(),
        1200,
      );
      const stage = page.getByTestId('card-stage');
      await click(page, stage.getByRole('button', { name: /Paris/ }).first(), 1500);
      const panel = page.locator('.gs-beh-panel');
      await panel.waitFor();
      await click(page, panel.getByRole('tab', { name: 'Blocks' }), 1800);
      await click(page, panel.getByRole('tab', { name: 'GhostScript' }), 2600);
      await click(page, panel.getByRole('tab', { name: 'Blocks' }), 1200);
    });
  },
  // AI: real local Ollama model, plan review, approve, undo.
  async ai(browser) {
    await withScene(browser, 'ai', LOCAL, async (page) => {
      await page.getByLabel('New Stack title').fill('Local AI');
      await click(page, page.getByRole('button', { name: 'Create Stack' }), 1200);
      await click(page, page.getByRole('menuitem', { name: 'View', exact: true }), 500);
      await click(page, page.getByRole('menuitem', { name: /AI assistant/ }), 1000);
      const p = page.getByRole('complementary', { name: 'AI assistant' });
      await click(page, p.getByRole('tab', { name: 'Provider' }), 600);
      await p.getByRole('combobox', { name: 'Provider' }).selectOption('ollama');
      await p.getByLabel('Base URL').fill('http://127.0.0.1:11434');
      await p.getByLabel('Model').fill(process.env.OLLAMA_MODEL ?? 'gemma3:4b');
      await click(page, p.getByRole('button', { name: 'Save settings' }), 400);
      await click(page, p.getByRole('button', { name: 'Test connection' }), 400);
      await p.getByTestId('ai-connection').getByText(/ready/).waitFor({ timeout: 30_000 });
      await wait(1200);
      await click(page, p.getByRole('tab', { name: 'Assistant' }), 600);
      await glide(page, p.getByLabel('Describe the change'));
      await p
        .getByLabel('Describe the change')
        .fill('Add a card called Result with a text element that says the quiz is finished.');
      await wait(1200);
      await click(page, p.getByRole('button', { name: 'Ask for a plan' }), 300);
      await p.getByTestId('ai-review').waitFor({ timeout: 240_000 });
      await wait(3500);
      await click(page, p.getByRole('button', { name: 'Approve and apply' }), 2500);
      await page.keyboard.press('Escape');
      await wait(1200);
      await click(page, page.getByRole('button', { name: 'Undo', exact: true }), 1800);
      await click(page, page.getByRole('button', { name: 'Redo', exact: true }), 1800);
    });
  },
  // Export: standalone web app that runs from file:// without the editor.
  async export(browser) {
    const { mkdtempSync, mkdirSync: mk, writeFileSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { join, dirname } = await import('node:path');
    const { unzipSync } = await import('fflate');
    let exported = null;
    await withScene(browser, 'export', LOCAL, async (page) => {
      await click(page, page.getByRole('button', { name: 'Inventory list' }), 1500);
      await page.getByRole('navigation', { name: 'Cards' }).waitFor();
      const dl = page.waitForEvent('download');
      await click(page, page.getByRole('button', { name: 'Export web app' }), 800);
      const file = await dl;
      const files = unzipSync((await import('node:fs')).readFileSync(await file.path()));
      const dir = mkdtempSync(join(tmpdir(), 'gs-demo-'));
      for (const [name, data] of Object.entries(files)) {
        const t = join(dir, name);
        mk(dirname(t), { recursive: true });
        writeFileSync(t, data);
      }
      exported = join(dir, 'index.html');
      await wait(1500);
    });
    // Second clip: the exported app on file://, no editor around it.
    await withScene(browser, 'export-run', 'about:blank', async (page) => {
      await page.goto(`file://${exported}`);
      await wait(1500);
      const inputs = page.getByRole('textbox');
      if (await inputs.count()) {
        await type(inputs.first(), 'Lantern', 70);
        const add = page.getByRole('button').first();
        await click(page, add, 1200);
      }
      await wait(1800);
    });
  },
};

const browser = await chromium.launch();
const which = process.argv[2] ?? 'all';
mkdirSync(OUT, { recursive: true });
try {
  for (const [name, fn] of Object.entries(scenes)) {
    if (which === 'all' || which === name) {
      console.log('recording', name);
      await fn(browser);
    }
  }
} finally {
  await browser.close();
}
