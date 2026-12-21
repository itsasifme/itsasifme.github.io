import en, { type Content } from './en';
import de from './de';

export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** The home page of each language. */
export const homePath: Record<Lang, string> = { en: '/', de: '/de/' };

const content: Record<Lang, Content> = { en, de };

/** Returns all the text for one language. */
export function useContent(lang: Lang): Content {
    return content[lang];
}

/** Translates a tag or skill name, or returns it unchanged. */
export function term(t: Content, name: string): string {
    return t.terms[name] ?? name;
}
