import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const widths = [360, 768, 1280, 1920];
const EXE = 'C:\\Users\\siddh\\AppData\\Local\\ms-playwright\\chromium-1248\\chrome-win64\\chrome.exe';

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: EXE });
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      errors.push(`${msg.type().toUpperCase()}: ${msg.text()}`);
    }
  });
  page.on('pageerror', (e) => errors.push(`PAGE ERROR: ${e.message}`));

  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await page.waitForSelector('h1', { timeout: 30000 });

  // Hero text present (WebGL may or may not render)
  const heroName = await page.locator('h1').textContent();
  console.log('HERO NAME:', heroName.trim().replace(/\s+/g, ' '));

  // Theme switch + persistence
  await page.locator('.theme-switch__btn').first().click();
  await page.waitForTimeout(300);
  let theme = await page.evaluate(() => document.documentElement.dataset.theme);
  console.log('THEME AFTER CLICK:', theme);
  await page.reload({ waitUntil: 'networkidle' });
  theme = await page.evaluate(() => document.documentElement.dataset.theme);
  console.log('THEME AFTER RELOAD:', theme);

  // Skip link focus
  await page.keyboard.press('Tab');
  const skipFocused = await page.locator('.skip-link:focus').count();
  console.log('SKIP LINK FOCUSED ON FIRST TAB:', skipFocused > 0);

  // Screenshots at all widths
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.screenshot({ path: `docs/screenshots/w${w}.png`, fullPage: true });
    console.log(`screenshot w${w} saved`);
  }

  // Layout overflow check: compare document scroll width to viewport
  const overflow = await page.evaluate(() => {
    const vw = window.innerWidth;
    const sw = document.documentElement.scrollWidth;
    return { vw, sw, overflows: sw > vw + 2 };
  });
  console.log('LAYOUT OVERFLOW CHECK:', overflow);

  // Nav links exist
  const links = await page.locator('nav a').count();
  console.log('NAV LINKS:', links);

  // External links open in new tab
  const ext = await page.locator('a[target="_blank"]').count();
  console.log('EXTERNAL LINKS (target=_blank):', ext);

  // Console errors
  console.log('CONSOLE ERRORS/WARNINGS:', errors.length);
  errors.forEach((e) => console.log(' ', e));

  // Accessibility audit with axe-core
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const violations = results.violations;
  const critical = violations.filter((v) => v.impact === 'critical');
  const serious = violations.filter((v) => v.impact === 'serious');
  console.log(`AXE VIOLATIONS: total=${violations.length} critical=${critical.length} serious=${serious.length}`);
  for (const v of violations) {
    console.log(`  [${v.impact}] ${v.id} — ${v.description} (${v.nodes.length} node(s))`);
    for (const n of v.nodes.slice(0, 3)) {
      console.log('      ', n.html.slice(0, 120));
    }
  }

  await context.close();
  await browser.close();
  process.exit(critical.length || serious.length || errors.length ? 1 : 0);
})();
