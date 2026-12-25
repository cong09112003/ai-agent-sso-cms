import { countries, DEFAULT_COUNTRY_CODE, getCountryByCode } from '@constants/countries';

const digitsOnly = (value) => String(value ?? '').replace(/\D/g, '');

// Tách số điện thoại cũ (vd "+44 7700 900123", "0916818079") thành 3 phần.
const splitLegacyPhone = (raw) => {
    const text = String(raw ?? '').trim();
    const vn = getCountryByCode(DEFAULT_COUNTRY_CODE);
    if (!text) return { phoneCountryCode: vn.code, phoneDialCode: vn.dial, phone: '' };
    if (text.startsWith('+') || text.startsWith('00')) {
        const digits = digitsOnly(text.startsWith('00') ? text.slice(2) : text);
        // ưu tiên mã vùng dài nhất khớp
        const matched = [...countries]
            .sort((a, b) => b.dial.length - a.dial.length)
            .find((c) => digits.startsWith(c.dial.slice(1)));
        if (matched) {
            return {
                phoneCountryCode: matched.code,
                phoneDialCode: matched.dial,
                phone: digits.slice(matched.dial.length - 1),
            };
        }
    }
    return {
        phoneCountryCode: vn.code,
        phoneDialCode: vn.dial,
        phone: digitsOnly(text).replace(/^0+/, ''),
    };
};

// Lấy giá trị 3 trường phone từ record (mới hoặc cũ).
export const extractPhoneValues = (record) => {
    if (record?.phoneDialCode || record?.phoneCountryCode) {
        const country = getCountryByCode(record.phoneCountryCode);
        return {
            phoneCountryCode: record.phoneCountryCode || country?.code || DEFAULT_COUNTRY_CODE,
            phoneDialCode: record.phoneDialCode || country?.dial,
            phone: digitsOnly(record.phone),
        };
    }
    return splitLegacyPhone(record?.phone);
};

// Chuẩn hóa trước khi gửi: chỉ giữ số, bỏ số 0 đầu, đảm bảo có dialCode.
export const normalizePhoneValues = (values) => {
    const country = getCountryByCode(values?.phoneCountryCode || DEFAULT_COUNTRY_CODE);
    return {
        phoneCountryCode: country.code,
        phoneDialCode: country.dial,
        phone: digitsOnly(values?.phone).replace(/^0+/, ''),
    };
};

// Hiển thị "+84 912 345 678".
export const formatPhoneDisplay = (record) => {
    if (!record) return '';
    const digits = digitsOnly(record.phone);
    if (!record.phoneDialCode || !digits) return record.phone || '';
    const grouped = digits.replace(/(\d{3})(?=\d)/g, '$1 ');
    return `${record.phoneDialCode} ${grouped}`;
};

export const validatePhoneNumber = (_, value) => {
    const digits = digitsOnly(value).replace(/^0+/, '');
    if (!value) return Promise.resolve();
    if (digits.length < 6 || digits.length > 14) {
        return Promise.reject('Số điện thoại không hợp lệ, vui lòng nhập lại');
    }
    return Promise.resolve();
};
