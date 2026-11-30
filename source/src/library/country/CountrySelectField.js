import React, { useMemo } from 'react';
import { Form, Select } from 'antd';
import { defineMessages, useIntl } from 'react-intl';
import countries from './countries';
import CountryFlag from './CountryFlag';
import { getCountryName } from './getCountryName';

const messages = defineMessages({
    required: 'Bắt buộc',
});

const normalize = (text) =>
    String(text || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase();

/** Options {value: code, label: localized name} sorted by localized name (plain string labels, usable in filters). */
export const getCountryOptions = (locale) =>
    countries
        .map((c) => ({ value: c.code, label: getCountryName(c.code, locale) }))
        .sort((a, b) => a.label.localeCompare(b.label, locale));

const CountrySelectField = ({ label, name, required, rules, placeholder, disabled, allowClear = true, formItemProps, ...props }) => {
    const { locale, formatMessage } = useIntl();

    const options = useMemo(
        () =>
            getCountryOptions(locale).map((o) => {
                const c = countries.find((x) => x.code === o.value);
                return {
                    value: o.value,
                    label: (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <CountryFlag code={o.value} />
                            <span>{o.label}</span>
                        </span>
                    ),
                    searchText: normalize(`${o.label} ${c.name} ${c.iso2} ${c.code}`),
                };
            }),
        [locale],
    );

    const fieldRules = [
        ...(required
            ? [{ required: true, message: formatMessage(messages.required) }]
            : []),
        ...(rules || []),
    ];

    return (
        <Form.Item label={label} name={name} rules={fieldRules} {...formItemProps}>
            <Select
                showSearch
                allowClear={allowClear}
                disabled={disabled}
                placeholder={placeholder}
                options={options}
                optionLabelProp="label"
                filterOption={(input, option) => option.searchText.includes(normalize(input.trim()))}
                {...props}
            />
        </Form.Item>
    );
};

export default CountrySelectField;
