import { expect, test, type Page } from '@playwright/test';

const pages = [
    { path: '/', lang: 'en', heading: 'Experience', other: { lang: 'de', path: '/de/' } },
    { path: '/de/', lang: 'de', heading: 'Berufserfahrung', other: { lang: 'en', path: '/' } },
];

/** Collects console errors and failed requests while the page loads. */
function watchErrors(page: Page): string[] {
    const errors: string[] = [];
    page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('requestfailed', (r) => errors.push(`failed: ${r.url()}`));
    return errors;
}

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

/** Opens a page without waiting for fonts and CDN files, which keeps tests fast. */
const open = (page: Page, path: string) => page.goto(path, { waitUntil: 'domcontentloaded' });

for (const p of pages) {
    test.describe(`${p.path} page`, () => {
        test('loads without errors', async ({ page }) => {
            const errors = watchErrors(page);
            await page.goto(p.path, { waitUntil: 'networkidle' });
            await expect(page.locator('h1')).toContainText('Md Asif');
            await expect(page.locator('#experience h2')).toHaveText(p.heading);
            expect(errors).toEqual([]);
        });

        test('loads nothing from other servers', async ({ page, baseURL }) => {
            const outside: string[] = [];
            page.on('request', (r) => {
                if (!r.url().startsWith(baseURL!) && !r.url().startsWith('data:')) outside.push(r.url());
            });
            await page.goto(p.path, { waitUntil: 'networkidle' });
            expect(outside).toEqual([]);
        });

        test('has the right language and SEO tags', async ({ page, request }) => {
            await open(page, p.path);
            await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
            await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://itsasif.me${p.path}`);
            await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://itsasif.me/');
            await expect(page.locator('link[hreflang="de"]')).toHaveAttribute('href', 'https://itsasif.me/de/');
            await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://itsasif.me/');
            await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
            const og = await page.locator('meta[property="og:image"]').getAttribute('content');
            expect(og).toContain(p.lang === 'de' ? 'og-de.png' : 'og.png');
            expect((await request.get(new URL(og!).pathname)).status()).toBe(200);
        });

        test('every menu link points to a section', async ({ page }) => {
            await open(page, p.path);
            const hrefs = await page
                .locator('nav a[href^="#"]')
                .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
            for (const href of hrefs.filter((h) => h && h.length > 1)) {
                await expect(page.locator(href!)).toHaveCount(1);
            }
        });

        test('all local images exist', async ({ page, request }) => {
            await open(page, p.path);
            const srcs = await page
                .locator('img[src^="/"]')
                .evaluateAll((imgs) => [...new Set(imgs.map((i) => i.getAttribute('src')))]);
            expect(srcs.length).toBeGreaterThan(10);
            for (const src of srcs) {
                expect((await request.get(src!)).status(), src!).toBe(200);
            }
        });

        test('globe button opens the other language', async ({ page }) => {
            await open(page, p.path);
            const globe = page.locator(`nav a[data-lang="${p.other.lang}"]:visible`);
            await expect(globe).toHaveCount(1);
            await globe.click();
            await expect(page).toHaveURL(p.other.path);
            await expect(page.locator('html')).toHaveAttribute('lang', p.other.lang);
            expect(await page.evaluate(() => localStorage.lang)).toBe(p.other.lang);
        });
    });
}

test.describe('language banner', () => {
    test('German browser sees "Auf Deutsch lesen" on the English page', async ({ browser }) => {
        const ctx = await browser.newContext({ locale: 'de-DE' });
        const page = await ctx.newPage();
        await open(page, '/');
        const banner = page.locator('[data-banner="de"]');
        await expect(banner).toBeVisible();
        await banner.getByRole('link', { name: 'Auf Deutsch lesen' }).click();
        await expect(page).toHaveURL('/de/');
        await expect(page.locator('[data-banner]:visible')).toHaveCount(0);
        await ctx.close();
    });

    test('the banner never covers the footer', async ({ browser }) => {
        const ctx = await browser.newContext({ locale: 'de-DE', viewport: { width: 390, height: 800 } });
        const page = await ctx.newPage();
        await page.goto('/', { waitUntil: 'networkidle' });
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const covered = await page.evaluate(() => {
            const b = document.querySelector('[data-banner="de"]')!.getBoundingClientRect();
            return [...document.querySelectorAll('footer a, footer p')].some((e) => {
                const r = e.getBoundingClientRect();
                return r.bottom > b.top && r.top < b.bottom;
            });
        });
        expect(covered).toBe(false);
        await ctx.close();
    });

    test('closing the banner keeps it away', async ({ browser }) => {
        const ctx = await browser.newContext({ locale: 'de-DE' });
        const page = await ctx.newPage();
        await open(page, '/');
        await page.locator('[data-banner="de"] [data-banner-close]').click();
        await expect(page.locator('[data-banner="de"]')).toHaveCount(0);
        await page.reload();
        await expect(page.locator('[data-banner="de"]')).toBeHidden();
        await ctx.close();
    });

    test('English browser sees no banner on the English page', async ({ page }) => {
        await open(page, '/');
        await expect(page.locator('[data-banner]:visible')).toHaveCount(0);
    });

    test('English browser sees "Read in English" on the German page', async ({ page }) => {
        await open(page, '/de/');
        await expect(page.locator('[data-banner="en"]')).toBeVisible();
    });
});

test('dark mode toggle works and is remembered', async ({ page }) => {
    await open(page, '/');
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    const toggle = page.locator('[data-theme-toggle]:visible');
    await expect(toggle).toHaveAttribute('aria-checked', 'false');
    await toggle.click();
    await expect(html).toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute('aria-checked', 'true');
    await page.reload();
    await expect(html).toHaveClass(/dark/);
});

test('dark mode is set before the page paints', async ({ page }) => {
    // Records whether the page is dark at the moment <body> first appears
    await page.addInitScript(() => {
        localStorage.setItem('theme', 'dark');
        new MutationObserver((_, obs) => {
            if (document.body) {
                (window as unknown as { darkAtBody: boolean }).darkAtBody =
                    document.documentElement.classList.contains('dark');
                obs.disconnect();
            }
        }).observe(document, { childList: true, subtree: true });
    });
    await open(page, '/');
    expect(await page.evaluate(() => (window as unknown as { darkAtBody: boolean }).darkAtBody)).toBe(true);
});

test('mobile menu opens, has Contact, and closes after a tap', async ({ page }) => {
    test.skip(!isMobile(page), 'mobile only');
    await page.goto('/', { waitUntil: 'networkidle' });
    const button = page.getByRole('button', { name: 'Open menu' });
    const menuLink = page.locator('nav a[href="#projects"].block');
    await expect(menuLink).toBeHidden();
    await button.click();
    await expect(menuLink).toBeVisible();
    await expect(page.locator('nav a[href="#contact"].block')).toBeVisible();
    await expect(page.locator('nav [x-show] a[data-lang="de"]')).toHaveText('Deutsch');
    await menuLink.click();
    await expect(menuLink).toBeHidden();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('mobile menu stays hidden before the menu script runs', async ({ page }) => {
    test.skip(!isMobile(page), 'mobile only');
    // Stop the page scripts, as if they were still loading
    await page.route(/\/_astro\/.*\.js$/, (r) => r.abort());
    await open(page, '/');
    await expect(page.locator('nav a[href="#experience"].block')).toBeHidden();
});

test('unknown pages show the 404 page', async ({ page }) => {
    const res = await open(page, '/no-such-page');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1:visible')).toHaveText("This page doesn't exist");
    await expect(page.locator('main:visible a')).toHaveAttribute('href', '/');
});

test('unknown German pages show the German 404 page', async ({ page }) => {
    await open(page, '/de/no-such-page');
    await expect(page.locator('h1:visible')).toHaveText('Diese Seite gibt es nicht');
    await expect(page.locator('main:visible a')).toHaveAttribute('href', '/de/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('German readers get the German 404 page', async ({ browser }) => {
    const ctx = await browser.newContext({ locale: 'de-DE' });
    const page = await ctx.newPage();
    await open(page, '/no-such-page');
    await expect(page.locator('h1:visible')).toHaveText('Diese Seite gibt es nicht');
    await ctx.close();
});
