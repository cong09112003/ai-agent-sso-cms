import React from 'react';
import { getCountry } from './getCountryName';

// Only the PNGs in ./flags are bundled.
const flagContext = require.context('./flags', false, /\.png$/);
const flagKeys = new Set(flagContext.keys());

const getFlagSrc = (iso2) => {
    const key = `./${String(iso2).toLowerCase()}.png`;
    return flagKeys.has(key) ? flagContext(key) : null;
};

const CountryFlag = ({ code, size = 20, style }) => {
    const country = getCountry(code);
    if (!country) return null;
    const src = getFlagSrc(country.iso2);
    const height = Math.round(size * 0.75);
    if (src) {
        return (
            <img
                src={src}
                alt={country.name}
                width={size}
                style={{ height, objectFit: 'cover', borderRadius: 2, verticalAlign: 'middle', ...style }}
            />
        );
    }
    return (
        <span
            style={{
                display: 'inline-block',
                width: size,
                lineHeight: `${height}px`,
                textAlign: 'center',
                fontSize: Math.max(8, Math.round(size / 2.5)),
                border: '1px solid #d9d9d9',
                borderRadius: 2,
                verticalAlign: 'middle',
                ...style,
            }}
        >
            {country.iso2}
        </span>
    );
};

export default CountryFlag;
