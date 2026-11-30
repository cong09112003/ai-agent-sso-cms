import { DownloadOutlined, UploadOutlined } from '@ant-design/icons';
import apiConfig from '@constants/apiConfig';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { sendRequest } from '@services/api';
import { showErrorMessage } from '@services/notifyService';
import { showApiError } from '@utils/apiError';
import { Button, Form, Space, Upload } from 'antd';
import React, { useState } from 'react';
import { defineMessages, useIntl } from 'react-intl';

const messages = defineMessages({
    uploadFailed: 'Tải tệp lên thất bại',
    downloadFailed: 'Tải tệp xuống thất bại',
    chooseFile: 'Chọn tệp',
    replaceFile: 'Thay tệp khác',
    fileRequired: 'Vui lòng chọn tệp tài liệu',
});

// The SSO file-controller download needs the Bearer token, so the file is fetched as a blob and saved from a temporary link.
export const downloadSsoFile = (filePath, intl) => {
    if (!filePath) return Promise.resolve();
    return sendRequest(apiConfig.file.ssoDownload, {
        pathParams: { filePath: filePath.replace(/^\/+/, '') },
        mixinFuncs: { responseType: 'blob' },
    })
        .then(({ data }) => {
            const objectUrl = URL.createObjectURL(data);
            const link = document.createElement('a');
            link.href = objectUrl;
            link.download = filePath.split('/').pop();
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(objectUrl);
        })
        .catch(() => {
            showErrorMessage(intl.formatMessage(messages.downloadFailed));
        });
};

// Controlled by Form.Item: value = the filePath returned by file.ssoUpload (any document type).
const DocumentFileInput = ({ value, onChange }) => {
    const intl = useIntl();
    const { execute: executeUpFile } = useFetch(apiConfig.file.ssoUpload);
    const [uploading, setUploading] = useState(false);

    const customRequest = ({ file, onSuccess, onError }) => {
        setUploading(true);
        executeUpFile({
            data: { type: 'DOCUMENT', file },
            onCompleted: (response) => {
                setUploading(false);
                onSuccess();
                onChange?.(response.data?.filePath);
            },
            onError: (error) => {
                setUploading(false);
                onError(error);
                showApiError(error, intl, intl.formatMessage(messages.uploadFailed));
            },
        });
    };

    return (
        <Space wrap>
            <Upload showUploadList={false} customRequest={customRequest} maxCount={1}>
                <Button icon={<UploadOutlined />} loading={uploading}>
                    {intl.formatMessage(value ? messages.replaceFile : messages.chooseFile)}
                </Button>
            </Upload>
            {value && (
                <Button type="link" icon={<DownloadOutlined />} onClick={() => downloadSsoFile(value, intl)}>
                    {value.split('/').pop()}
                </Button>
            )}
        </Space>
    );
};

const DocumentFileField = ({ label, name = 'filePath' }) => {
    const translate = useTranslate();
    return (
        <Form.Item
            label={label}
            name={name}
            rules={[{ required: true, message: translate.formatMessage(messages.fileRequired) }]}
        >
            <DocumentFileInput />
        </Form.Item>
    );
};

export default DocumentFileField;
