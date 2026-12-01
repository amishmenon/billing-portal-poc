import { en } from './en';
import { es } from './es';
import type { MessagePath, Messages } from './types';

const catalogs: Record<'en' | 'es', Messages> = { en, es };

/**
 * English is the active locale.
 *
 * Future: choose "en" or "es" from the host mount locale
 * (`BillingPortalMountOptions.locale` in src/remote/mount.tsx) so this
 * portal can run in both languages. That host value is ignored for copy
 * until the switch is implemented. `es` stays in the catalog so both
 * dictionaries remain type-checked and ready.
 */
export const activeLocale = 'en' as const;

const lookup = (source: Messages, path: MessagePath): string => {
  const value = path.split('.').reduce<unknown>((current, key) => {
    if (current && typeof current === 'object' && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, source);

  if (typeof value !== 'string') {
    throw new Error(`Missing translation for "${path}".`);
  }

  return value;
};

export const t = (path: MessagePath, values?: Record<string, string | number>): string => {
  const template = lookup(catalogs[activeLocale], path);
  if (!values) return template;

  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
    values[name] === undefined ? '' : String(values[name])
  );
};
