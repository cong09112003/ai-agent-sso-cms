import countries from './countries';

const byCode = countries.reduce((rs, c) => ({ ...rs, [c.code]: c }), {});
const nameCache = {};
const displayNamesCache = {};

export const getCountry = (code) => byCode[code] || null;

const getDisplayNames = (locale) => {
    if (!(locale in displayNamesCache)) {
        try {
            displayNamesCache[locale] = new Intl.DisplayNames([locale], { type: 'region' });
        } catch (e) {
            displayNamesCache[locale] = null;
        }
    }
    return displayNamesCache[locale];
};

/**
 * Localized country name for a backend enum code (e.g. VIETNAM). Falls back to the English name, then the raw code.
 */
export const getCountryName = (code, locale = 'en') => {
    const country = byCode[code];
    if (!country) return code || '';
    const key = `${locale}|${code}`;
    if (!(key in nameCache)) {
        let name = null;
        try {
            name = getDisplayNames(locale)?.of(country.iso2) || null;
        } catch (e) {
            name = null;
        }
        nameCache[key] = name && name !== country.iso2 ? name : country.name;
    }
    return nameCache[key];
};

export default getCountryName;
