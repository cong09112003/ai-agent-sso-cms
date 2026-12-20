import { DEFAULT_FORMAT } from '@constants';
import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, BooleanField, DatePickerField, SelectField } from '@components/cms';
import MaskedNumberField from '@components/common/form/MaskedNumberField';
import RichTextField from '@components/common/form/RichTextField';
import { Card, Col, Row } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, { useEffect, useState } from 'react';
import { defineMessages, FormattedMessage } from 'react-intl';

dayjs.extend(customParseFormat);

const messages = defineMessages({
    jobPosition: 'Vị trí công việc',
});

const JobProfileForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing, fixedCompanyId }) => {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);

    const { data: companyOptions } = useFetch(apiConfig.company.autocomplete, {
        immediate: true,
        params: { page: 0, size: 1000 },
        mappingData: ({ data }) => data.content.map((item) => ({ value: item.id, label: item.name })),
    });
    const { data: accountOptions } = useFetch(apiConfig.account.autocomplete, {
        immediate: true,
        params: { page: 0, size: 1000 },
        mappingData: ({ data }) =>
            data.content.map((item) => ({ value: item.id, label: item.fullName || item.username })),
    });

    // make sure the current company/account stay selectable even if they are not in the autocomplete result
    const withCurrent = (options, current, getLabel) =>
        current && !options?.some((item) => item.value === current.id)
            ? [{ value: current.id, label: getLabel(current) }, ...(options || [])]
            : options || [];
    const allCompanyOptions = withCurrent(companyOptions, dataDetail?.company, (item) => item.name);
    const allAccountOptions = withCurrent(accountOptions, dataDetail?.account, (item) => item.fullName || item.username);

    const [companyId, setCompanyId] = useState(null);
    const { data: positionOptions, execute: fetchPositions } = useFetch(apiConfig.jobPosition.autocomplete, {
        mappingData: ({ data }) =>
            data.content.map((item) => ({ value: item.id, label: item.name })),
    });
    // old rows have no position (jobPosition is null) so the current one is only added when present
    const currentPosition = dataDetail?.jobPosition;
    const allPositionOptions =
        companyId && companyId === dataDetail?.company?.id && currentPosition
            ? withCurrent(positionOptions, currentPosition, (item) => item.name)
            : positionOptions || [];

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    useEffect(() => {
        if (companyId) {
            fetchPositions({ params: { companyId, page: 0, size: 1000 } });
        }
    }, [companyId]);

    const handleValuesChange = (changedValues, allValues) => {
        if (changedValues.companyId !== undefined) {
            form.setFieldsValue({ jobPositionId: undefined });
            setCompanyId(changedValues.companyId || null);
        }
        onValuesChange(changedValues, allValues);
    };

    const handleSubmit = (values) => {
        return mixinFuncs.handleSubmit({
            ...values,
            isPermanent: !!values.isPermanent,
            grossSalary: values.grossSalary ?? null,
            joinAt: values.joinAt ? dayjs(values.joinAt).format(DEFAULT_FORMAT) : null,
        });
    };

    useEffect(() => {
        if (!isEditing) {
            form.setFieldsValue({
                status: statusValues[0].value,
                isPermanent: false,
            });
        }
    }, [isEditing]);

    useEffect(() => {
        form.setFieldsValue({
            ...dataDetail,
            accountId: dataDetail?.account?.id,
            companyId: dataDetail?.company?.id || fixedCompanyId,
            jobPositionId: dataDetail?.jobPosition?.id,
            joinAt: dataDetail?.joinAt ? dayjs(dataDetail.joinAt, DEFAULT_FORMAT) : null,
        });
        setCompanyId(dataDetail?.company?.id || fixedCompanyId || null);
    }, [dataDetail]);

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={handleValuesChange}>
            <Card className="card-form" bordered={false}>
                <Row gutter={10}>
                    <Col span={12}>
                        <SelectField
                            required
                            label={<FormattedMessage defaultMessage="Tài khoản" />}
                            name="accountId"
                            options={allAccountOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={!!fixedCompanyId}
                            label={<FormattedMessage defaultMessage="Doanh nghiệp" />}
                            name="companyId"
                            options={allCompanyOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={!companyId}
                            label={translate.formatMessage(messages.jobPosition)}
                            name="jobPositionId"
                            options={allPositionOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <MaskedNumberField
                            name="grossSalary"
                            label={<FormattedMessage defaultMessage="Lương gộp (VND)" />}
                            min={0}
                            precision={0}
                        />
                    </Col>
                    <Col span={12}>
                        <DatePickerField
                            name="joinAt"
                            label={<FormattedMessage defaultMessage="Ngày vào làm" />}
                            showTime
                            format={DEFAULT_FORMAT}
                            style={{ width: '100%' }}
                        />
                    </Col>
                    <Col span={12}>
                        <BooleanField
                            name="isPermanent"
                            label={<FormattedMessage defaultMessage="Nhân viên chính thức" />}
                            formItemProps={{ style: { marginTop: 30 } }}
                            labelAlign="flex-start"
                        />
                    </Col>
                    <Col span={24}>
                        <RichTextField
                            name="jobDescription"
                            label={<FormattedMessage defaultMessage="Mô tả công việc" />}
                        />
                    </Col>
                    {isEditing && (
                        <Col span={12}>
                            <SelectField
                                required
                                label={<FormattedMessage defaultMessage="Tình trạng" />}
                                name="status"
                                options={statusValues}
                            />
                        </Col>
                    )}
                </Row>

                <div className="footer-card-form">{actions}</div>
            </Card>
        </BaseForm>
    );
};

export default JobProfileForm;
