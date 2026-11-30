# Country library

Reusable country picker/label. The stored/sent value is the backend enum `code` (e.g. `VIETNAM`, `SOUTH_KOREA`).

```js
import { CountrySelectField, CountryLabel, CountryFlag, getCountryName, getCountryOptions } from '@library/country';

<CountrySelectField name="nation" label="Quốc gia" />   // antd Form field, searchable (no accents / any case)
<CountryLabel code="VIETNAM" />                         // flag + localized name (tables)
<CountryFlag code="VIETNAM" size={24} />
getCountryName('VIETNAM', 'vi');                        // "Việt Nam"
getCountryOptions(locale);                              // [{ value, label }] for filters (SELECT)
```

- `countries.js` is generated from `docs/contracts/countries.json` (249 entries: `code`, `iso2`, `name`).
- Names come from `Intl.DisplayNames` for the current UI locale, falling back to the English `name`.
- Flags are bundled PNGs (`flags/<iso2>.png`, from flagcdn w40) because Windows does not render emoji flags; a missing flag falls back to an iso2 badge.
- Adding a UI language: nothing to do, names follow the browser `Intl` data automatically.
