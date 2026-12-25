import { countries, DEFAULT_COUNTRY_CODE, getCountryByCode } from '@constants/countries';
import { validatePhoneNumber } from '@utils/phone';
import { Form, Input, Select, Space } from 'antd';
import React, { useEffect } from 'react';

const options = countries.map((item) => ({
    value: item.code,
    label: `${item.code} ${item.dial}`,
    searchText: `${item.code} ${item.dial} ${item.name}`.toLowerCase(),
    name: item.name,
    dial: item.dial,
}));

/**
 * Trường số điện thoại gồm 3 phần: phoneCountryCode, phoneDialCode (ẩn), phone.
 * Dùng bên trong Ant Design Form / BaseForm.
 */
const PhoneNumberField = ({ label = 'Số điện thoại', required = false, disabled = false, rules = [] }) => {
    const form = Form.useFormInstance();
    const countryCode = Form.useWatch('phoneCountryCode', form);

    useEffect(() => {
        const code = countryCode || DEFAULT_COUNTRY_CODE;
        const dial = getCountryByCode(code)?.dial;
        if (dial && form.getFieldValue('phoneDialCode') !== dial) {
            form.setFieldsValue({ phoneDialCode: dial });
        }
        if (!countryCode) form.setFieldsValue({ phoneCountryCode: DEFAULT_COUNTRY_CODE });
    }, [countryCode]);

    return (
        <Form.Item label={label} required={required}>
            <Space.Compact style={{ width: '100%' }}>
                <Form.Item name="phoneCountryCode" noStyle initialValue={DEFAULT_COUNTRY_CODE}>
                    <Select
                        showSearch
                        disabled={disabled}
                        style={{ width: 130 }}
                        popupMatchSelectWidth={false}
                        options={options}
                        optionRender={(option) => `${option.data.value} ${option.data.dial} · ${option.data.name}`}
                        filterOption={(input, option) => option.searchText.includes(input.toLowerCase())}
                    />
                </Form.Item>
                <Form.Item
                    name="phone"
                    noStyle
                    normalize={(value) => String(value ?? '').replace(/\D/g, '')}
                    rules={[
                        ...(required ? [{ required: true, message: 'Vui lòng nhập số điện thoại' }] : []),
                        { validator: validatePhoneNumber },
                        ...rules,
                    ]}
                >
                    <Input disabled={disabled} inputMode="numeric" placeholder="912345678" />
                </Form.Item>
            </Space.Compact>
            <Form.Item name="phoneDialCode" hidden noStyle>
                <Input type="hidden" />
            </Form.Item>
        </Form.Item>
    );
};

export default PhoneNumberField;
