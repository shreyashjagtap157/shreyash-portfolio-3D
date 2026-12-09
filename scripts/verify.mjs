import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { preview } from 'vite';
import { mkdir, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const baseURL = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4173';
const screenshotDirectory = process.env.PORTFOLIO_SCREENSHOT_DIR || await mkdtemp(join(tmpdir(), 'portfolio-3d-'));
const widths = [360, 768, 1280, 1920];
const failures = [];
const warnings = [];
let server;
let browser;

function fail(message) {
  failures.push(message);
  console.error('FAIL: ' + message);
}

async function waitForPreview() {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseURL);
      const ready = response.ok;
      await response.body?.cancel().catch(() => {});
      if (ready) return;
    } catch {
      // Wait for Vite preview to bind its port.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('Timed out waiting for ' + baseURL);
}

async function checkChapter(page, id, label) {
  await page.evaluate((sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) throw new Error('Missing section #' + sectionId);
    const bounds = element.getBoundingClientRect();
    const sectionCenter = bounds.top + window.scrollY + bounds.height / 2;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: Math.max(0, Math.min(maxScroll, sectionCenter - window.innerHeight / 2)), behavior: 'auto' });
  }, id);

  try {
    await page.waitForFunction(
      (expected) => document.querySelector('.stage')?.textContent.includes(expected),
      label,
      { timeout: 8000 }
    );
  } catch {
    const state = await page.evaluate(() => ({
      scrollY: Math.round(window.scrollY),
      viewportHeight: window.innerHeight,
      stage: document.querySelector('.stage')?.textContent.trim() ?? null,
      chapters: [...document.querySelectorAll('main section[id]')].map((section) => ({
        id: section.id,
        top: Math.round(section.getBoundingClientRect().top + window.scrollY),
        height: Math.round(section.getBoundingClientRect().height),
      })),
    }));
    fail('Chapter ' + id + ' did not activate expected label "' + label + '": ' + JSON.stringify(state));
  }
}

try {
  await mkdir(screenshotDirectory, { recursive: true });
  if (process.env.PORTFOLIO_PREVIEW_URL) {
    await waitForPreview();
  } else {
    server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } });
    await waitForPreview();
  }

  const launchOptions = {
    headless: true,
    args: process.env.CI
      ? ['--no-sandbox', '--disable-dev-shm-usage', '--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
      : [],
  };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    launchOptions.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }
  browser = await chromium.launch(launchOptions);

  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  page.on('console', (message) => {
    if (message.type() === 'error') {
      if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(message.text())) warnings.push(message.text());
      else fail('Browser console: ' + message.text());
    }
  });
  page.on('pageerror', (error) => fail('Uncaught browser error: ' + error.message));

  const response = await page.goto(baseURL, { waitUntil: 'load', timeout: 30000 });
  if (!response?.ok()) fail('Preview returned HTTP ' + (response?.status() || 'no response'));
  await page.waitForSelector('h1', { timeout: 30000 });
  // The real site uses smooth scrolling; disable it for exact chapter-boundary assertions.
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForSelector('.loader', { state: 'detached', timeout: 10000 });
  await page.screenshot({ path: join(screenshotDirectory, 'hero.png'), fullPage: false, timeout: 15000 });

  const name = (await page.locator('h1').textContent())?.trim();
  if (!name) fail('Hero heading is empty');
  else console.log('HERO: ' + name);

  await page.locator('.theme-switch__btn').nth(1).click();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'orbital');
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'orbital');
  await page.waitForSelector('.loader', { state: 'detached', timeout: 10000 });
  console.log('THEME: selection and persistence passed');

  await page.keyboard.press('Tab');
  if (await page.locator('.skip-link:focus').count() !== 1) fail('Skip link is not the first keyboard stop');

  const chapters = [
    ['top', 'Seed'],
    ['about', 'Principles'],
    ['work', 'Projects'],
    ['experience', 'Path'],
    ['stack', 'Capabilities'],
    ['contact', 'Contact'],
  ];
  for (const chapter of chapters) {
    await checkChapter(page, chapter[0], chapter[1]);
    if (chapter[0] === 'work') {
      await page.screenshot({ path: join(screenshotDirectory, 'chapter-work.png'), fullPage: false, timeout: 15000 });
    }
    console.log('CHAPTER: ' + chapter[0] + ' -> ' + chapter[1]);
  }

  // Start responsive viewport captures from the hero, not whichever section was last checked.
  await checkChapter(page, 'top', 'Seed');

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const viewportWidth = window.innerWidth;
      const overflowingElements = [...document.querySelectorAll('body *')]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            tag: element.tagName.toLowerCase(),
            id: element.id || null,
            className: typeof element.className === 'string' ? element.className.trim().slice(0, 100) : '',
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
            position: style.position,
            overflowX: style.overflowX,
          };
        })
        .filter((element) => element.right > viewportWidth + 2 || element.left < -2)
        .sort((a, b) => b.right - a.right)
        .slice(0, 15);
      const bodyAfter = getComputedStyle(document.body, '::after');
      const htmlAfter = getComputedStyle(document.documentElement, '::after');
      const canvas = document.querySelector('.global-scene canvas');
      let webgl = false;
      try { webgl = Boolean(canvas && (canvas.getContext('webgl2') || canvas.getContext('webgl'))); } catch {}
      return {
        viewportWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        stageDisplay: getComputedStyle(document.querySelector('.stage')).display,
        menuDisplay: getComputedStyle(document.querySelector('.nav__toggle')).display,
        canvasCount: document.querySelectorAll('.global-scene canvas').length,
        webgl,
        overflowingElements,
        pseudoElements: {
          bodyAfter: { position: bodyAfter.position, left: bodyAfter.left, right: bodyAfter.right, width: bodyAfter.width, transform: bodyAfter.transform },
          htmlAfter: { position: htmlAfter.position, left: htmlAfter.left, right: htmlAfter.right, width: htmlAfter.width, transform: htmlAfter.transform },
        },
      };
    });
    if (layout.documentWidth > width + 2 || layout.bodyWidth > width + 2) fail('Horizontal overflow at ' + width + 'px: ' + JSON.stringify(layout));
    if (width <= 600 && layout.stageDisplay !== 'none') fail('Stage indicator should be hidden at ' + width + 'px');
    if (width > 600 && layout.stageDisplay === 'none') fail('Stage indicator should be visible at ' + width + 'px');
    if (layout.menuDisplay !== (width <= 860 ? 'block' : 'none')) fail('Navigation breakpoint mismatch at ' + width + 'px');
    if (layout.canvasCount !== 1 || !layout.webgl) fail('WebGL did not initialize at ' + width + 'px: ' + JSON.stringify(layout));
    if (width === 360 || width === 768 || width === 1280) {
      await page.screenshot({ path: join(screenshotDirectory, 'w' + width + '.png'), fullPage: false, timeout: 15000 });
    }
    console.log('VIEWPORT ' + width + 'px: ' + JSON.stringify(layout));
  }

  await page.setViewportSize({ width: 360, height: 800 });
  const menu = page.locator('.nav__toggle');
  await menu.click();
  if (await menu.getAttribute('aria-expanded') !== 'true') fail('Mobile navigation did not open');
  if (!(await page.locator('#nav-links').isVisible())) fail('Mobile navigation panel is not visible');
  await page.locator('#nav-links a[href="#about"]').click();
  if (await menu.getAttribute('aria-expanded') !== 'false') fail('Mobile navigation did not close after selecting a section');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await checkChapter(page, 'top', 'Seed');
  await checkChapter(page, 'contact', 'Contact');
  await page.waitForTimeout(350);
  await page.screenshot({ path: join(screenshotDirectory, 'reduced-motion-contact.png') });

  const fallbackContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await fallbackContext.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (['webgl', 'webgl2', 'experimental-webgl'].includes(String(type).toLowerCase())) return null;
      return original.call(this, type, ...args);
    };
  });
  const fallbackPage = await fallbackContext.newPage();
  await fallbackPage.goto(baseURL, { waitUntil: 'load', timeout: 30000 });
  await fallbackPage.waitForSelector('h1', { timeout: 30000 });
  const sections = await fallbackPage.locator('main section').count();
  if (sections < 6) fail('WebGL fallback left only ' + sections + ' content sections');
  await fallbackContext.close();

  for (const pair of [['mobile', 360], ['desktop', 1280]]) {
    await page.setViewportSize({ width: pair[1], height: 900 });
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    console.log('AXE ' + pair[0] + ': ' + result.violations.length + ' violation(s)');
    for (const violation of result.violations) {
      console.log('  [' + violation.impact + '] ' + violation.id + ': ' + violation.help);
      if (['critical', 'serious'].includes(violation.impact)) fail('Axe ' + pair[0] + ': ' + violation.id);
    }
  }

  console.log('BROWSER WARNINGS: ' + warnings.length);
  warnings.forEach((warning) => console.log('  ' + warning));
  console.log('VERIFICATION RESULT: ' + (failures.length ? 'FAILED' : 'PASSED') + ' (' + failures.length + ' failure(s))');
  await context.close();
} catch (error) {
  fail(error.stack || error.message);
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server?.httpServer) await new Promise((resolve) => server.httpServer.close(() => resolve()));
}
if (failures.length) process.exit(1);
