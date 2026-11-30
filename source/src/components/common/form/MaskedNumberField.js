import React, { useState } from 'react';
import { Form, Input, InputNumber } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';

export const MASK = '*****';

/** Read-only masked text (e.g. a table cell). */
export const MaskedValue = ({ value, revealable = false, format }) => {
    const [visible, setVisible] = useState(false);
    if (value === null || value === undefined || value === '') return null;
    const shown = visible ? (format ? format(value) : value) : MASK;
    return (
        <span>
            {shown}
            {revealable && (
                <span style={{ marginLeft: 8, cursor: 'pointer' }} onClick={() => setVisible(!visible)}>
                    {visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                </span>
            )}
        </span>
    );
};

const thousands = (value) => (value || value === 0 ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '');

// Form control: hidden by default (like Input.Password), eye icon reveals the editable formatted number.
const MaskedNumberInput = ({ value, onChange, disabled, min, precision, placeholder }) => {
    const [visible, setVisible] = useState(false);
    const icon = visible ? (
        <EyeOutlined onClick={() => setVisible(false)} />
    ) : (
        <EyeInvisibleOutlined onClick={() => setVisible(true)} />
    );
    if (!visible) {
        return (
            <Input
                readOnly
                disabled={disabled}
                value={value === null || value === undefined ? '' : MASK}
                placeholder={placeholder}
                suffix={icon}
                onFocus={() => setVisible(true)}
            />
        );
    }
    return (
        <InputNumber
            style={{ width: '100%' }}
            autoFocus
            disabled={disabled}
            min={min}
            precision={precision}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            formatter={thousands}
            parser={(v) => (v ? v.replace(/,/g, '') : v)}
            addonAfter={icon}
        />
    );
};

const MaskedNumberField = ({ label, name, required, rules, formItemProps, ...props }) => (
    <Form.Item
        label={label}
        name={name}
        rules={[...(required ? [{ required: true }] : []), ...(rules || [])]}
        {...formItemProps}
    >
        <MaskedNumberInput {...props} />
    </Form.Item>
);

export default MaskedNumberField;
