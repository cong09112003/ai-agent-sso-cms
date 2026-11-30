import React from 'react';
import { useIntl } from 'react-intl';
import CountryFlag from './CountryFlag';
import { getCountryName } from './getCountryName';

const CountryLabel = ({ code, size = 20 }) => {
    const { locale } = useIntl();
    if (!code) return null;
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <CountryFlag code={code} size={size} />
            <span>{getCountryName(code, locale)}</span>
        </span>
    );
};

export default CountryLabel;
