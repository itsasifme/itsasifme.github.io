import en, { type Content } from './en';

export const languages = { en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const content: Record<Lang, Content> = { en };

/** Returns all the text for one language. */
export function useContent(lang: Lang): Content {
    return content[lang];
}

/** Translates a tag or skill name, or returns it unchanged. */
export function term(t: Content, name: string): string {
    return t.terms[name] ?? name;
}
