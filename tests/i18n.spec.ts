import { expect, test } from '@playwright/test';
import en from '../src/i18n/en';
import de from '../src/i18n/de';
import type { Content } from '../src/i18n/en';

// TypeScript already checks that de.ts has the same keys as en.ts.
// This also checks what types can't: lists have the same length (so no
// bullet is missing) and no text is empty.

/** Lists every place where the two texts differ in shape. */
function compare(a: unknown, b: unknown, path: string, problems: string[]) {
    if (Array.isArray(a)) {
        if (!Array.isArray(b) || a.length !== b.length) {
            problems.push(`${path}: ${a.length} items in English, ${Array.isArray(b) ? b.length : 'none'} in German`);
            return;
        }
        a.forEach((item, i) => compare(item, b[i], `${path}[${i}]`, problems));
    } else if (a && typeof a === 'object') {
        for (const key of Object.keys(a)) {
            compare(
                (a as Record<string, unknown>)[key],
                (b as Record<string, unknown>)?.[key],
                `${path}.${key}`,
                problems,
            );
        }
    } else if (typeof a === 'string' && (typeof b !== 'string' || b.trim() === '')) {
        problems.push(`${path}: missing or empty in German`);
    }
}

/** terms only lists the words that need a translation, so it differs on purpose. */
function withoutTerms(c: Content): Partial<Content> {
    const copy: Partial<Content> = { ...c };
    delete copy.terms;
    return copy;
}

// Runs once: the mobile project skips this file (see playwright.config.ts)
test('German text has the same shape as English', () => {
    const problems: string[] = [];
    compare(withoutTerms(en), withoutTerms(de), 'de', problems);
    expect(problems).toEqual([]);
});
