import { CopyOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
    AutoCompleteField,
    BaseForm,
    BooleanField,
    CropImageField,
    NumericField,
    TextField,
} from '@components/cms';

import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useSsoFileUrl from '@hooks/useSsoFileUrl';
import useTranslate from '@hooks/useTranslate';
import { copyToClipboard } from '@utils';
import { showApiError } from '@utils/apiError';
import { Button, Card, Col, Form, Input, Row, Space } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, { useEffect, useState } from 'react';
import { defineMessages, FormattedMessage, useIntl } from 'react-intl';
import SettingsModal from './SettingModal';
import { AppConstants } from '@constants';
dayjs.extend(customParseFormat);

const messages = defineMessages({
    uploadFailed: 'Tải ảnh lên thất bại',
});

const AppForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, categories, isEditing }) => {
    const translate = useTranslate();
    const intl = useIntl();
    const { execute: executeUpFile } = useFetch(apiConfig.file.ssoUpload);
    const [logoPath, setLogoPath] = useState(null);
    const logoSrc = useSsoFileUrl(logoPath);
    const [arraySetting, setArraySetting] = useState([]);
    const statusValues = translate.formatKeys(statusOptions, ['label']);
    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });
    const isFlashCreate = Form.useWatch('isFlashCreate', form);
    const convertArrayToJson = (array) => {
        return array.reduce((acc, item) => {
            acc[item.key] = isNaN(item.value) || typeof item.value === 'boolean' ? item.value : Number(item.value);
            return acc;
        }, {});
    };

    const handleCopy = (record) => {
        const textCopy = {
            appId: record?.id,
            secretId: record?.secretId,
        };
        copyToClipboard(JSON.stringify(textCopy, null, 2));
    };
    const uploadLogo = (file, onSuccess, onError) => {
        executeUpFile({
            data: {
                type: 'AVATAR',
                file: file,
            },
            onCompleted: (response) => {
                onSuccess();
                setLogoPath(response.data?.filePath);
                setIsChangedFormValues(true);
            },
            onError: (error) => {
                onError();
                showApiError(error, intl, translate.formatMessage(messages.uploadFailed));
            },
        });
    };

    const handleSubmit = (values) => {
        const settings = convertArrayToJson(arraySetting);
        const jsonString = JSON.stringify(settings);
        const finalValues = {
            ...values,
            settings: jsonString,
            logoPath: logoPath || undefined,
        };
        return mixinFuncs.handleSubmit(finalValues);
    };
    function renderJsonToArray(data) {
        return Object.keys(data).map((key) => ({
            key: key,
            value: data[key],
        }));
    }

    useEffect(() => {
        if (dataDetail?.settings) {
            const result = renderJsonToArray(JSON.parse(dataDetail?.settings));
            setArraySetting(result);
        }

        form.setFieldsValue({
            ...dataDetail,
        });
    }, [dataDetail]);

    // Keyed on the value: in create mode dataDetail is a new {} on every render and would drop the upload.
    useEffect(() => {
        setLogoPath(dataDetail?.logoPath);
    }, [dataDetail?.logoPath]);

    useEffect(() => {
        if (!isEditing) {
            form.setFieldsValue({
                status: statusValues[0].value,
            });
        }
        // setArraySetting([{ key: 'tenantId', value: 1 }]);
    }, [isEditing]);

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={onValuesChange}>
            <Card className="card-form" bordered={false}>
                <Row gutter={12}>
                    <Col span={24}>
                        <CropImageField
                            label={<FormattedMessage defaultMessage="Logo" />}
                            name="logoPath"
                            imageUrl={logoSrc}
                            accept="image/*"
                            aspect={1 / 1}
                            uploadFile={uploadLogo}
                        />
                    </Col>
                    <Col span={12}>
                        <TextField
                            required
                            label={
                                <FormattedMessage
                                    defaultMessage="Tên ứng dụng"
                                    description=""
                                    id="source.src.modules.manager.AccountApp.appName"
                                />
                            }
                            name="name"
                        />
                    </Col>
                    {dataDetail?.id != AppConstants.appId && (
                        <Col span={12}>
                            <TextField required label={<FormattedMessage defaultMessage="Url api" />} name="url" />
                        </Col>
                    )}
                    {isEditing && (
                        <Col span={12}>
                            <Form.Item label="secret Id" name="secretId">
                                <Space.Compact
                                    style={{
                                        width: '100%',
                                    }}
                                >
                                    <Input disabled={true} value={dataDetail?.secretId} />
                                    <Button
                                        icon={<CopyOutlined />}
                                        onClick={() => handleCopy(dataDetail)}
                                        type="primary"
                                        style={{
                                            backgroundColor: '#ffffff',
                                            borderColor: '#d9d9d9',
                                            color: '#000000',
                                        }}
                                    />
                                </Space.Compact>
                            </Form.Item>
                        </Col>
                    )}
                    {isEditing && (
                        <Col span={12}>
                            <Form.Item label={<FormattedMessage defaultMessage="Api key (đồng bộ)" />}>
                                <Space.Compact style={{ width: '100%' }}>
                                    <Input.Password disabled={true} value={dataDetail?.apiKey} />
                                    <Button
                                        aria-label="copy api key"
                                        icon={<CopyOutlined />}
                                        disabled={!dataDetail?.apiKey}
                                        onClick={() => copyToClipboard(dataDetail?.apiKey)}
                                        type="primary"
                                        style={{
                                            backgroundColor: '#ffffff',
                                            borderColor: '#d9d9d9',
                                            color: '#000000',
                                        }}
                                    />
                                </Space.Compact>
                            </Form.Item>
                        </Col>
                    )}
                    {isEditing && (
                        <Col span={12}>
                            <NumericField width={"100%"} min={0} required label={<FormattedMessage defaultMessage="Phiên bản" />} fieldName="version" />
                        </Col>
                    )}
                </Row>
                <Row gutter={12}>
                    <Col span={24}>
                        <TextField
                            label={
                                <FormattedMessage
                                    defaultMessage="Mô tả"
                                    description=""
                                    id="source.src.modules.manager.AccountApp.descripstion"
                                />
                            }
                            type="textarea"
                            name="description"
                            required
                        />
                    </Col>
                </Row>
                {!isEditing && (
                    <BooleanField
                        labelAlign="flex-start"
                        label={<FormattedMessage defaultMessage="Cấu hình thêm" />}
                        name="isFlashCreate"
                    />
                )}
                {!isEditing && isFlashCreate && (
                    <Row gutter={12}>
                        <Col span={12}>
                            <AutoCompleteField
                                label={<FormattedMessage defaultMessage="Tài khoản admin" />}
                                name="accountId"
                                apiConfig={apiConfig.account.autocomplete}
                                mappingOptions={(item) => ({ value: item.id, label: item.fullName || item.username })}
                                searchParams={(text) => ({ fullName: text })}
                                required
                                useFetch={useFetch}
                            />
                        </Col>
                        <Col span={12}>
                            <Form.List name="permissionGroups" initialValue={[{}]}>
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map((field) => (
                                            <Row key={field.key} gutter={8} align="bottom" wrap={false}>
                                                <Col flex="auto">
                                                    <TextField
                                                        required
                                                        label={<FormattedMessage defaultMessage="Tên nhóm quyền" />}
                                                        name={[field.name, 'name']}
                                                    />
                                                </Col>
                                                {fields.length > 1 && (
                                                    <Col style={{ marginBottom: 24 }}>
                                                        <Button
                                                            danger
                                                            aria-label="delete"
                                                            icon={<DeleteOutlined />}
                                                            onClick={() => remove(field.name)}
                                                        />
                                                    </Col>
                                                )}
                                            </Row>
                                        ))}
                                        <Button
                                            block
                                            type="dashed"
                                            icon={<PlusOutlined />}
                                            onClick={() => add()}
                                            style={{ marginBottom: 24 }}
                                        >
                                            <FormattedMessage defaultMessage="Thêm nhóm quyền" />
                                        </Button>
                                    </>
                                )}
                            </Form.List>
                        </Col>
                    </Row>
                )}
                <SettingsModal
                    arraySetting={arraySetting}
                    setArraySetting={setArraySetting}
                    setIsChangedFormValues={setIsChangedFormValues}
                />

                <div className="footer-card-form" style={{ marginTop: 15 }}>
                    {actions}
                </div>
            </Card>
        </BaseForm>
    );
};

export default AppForm;
