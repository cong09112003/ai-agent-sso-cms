import { DEFAULT_FORMAT } from '@constants';
import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, BooleanField, DatePickerField, NumericField, SelectField, TextField } from '@components/cms';
import RichTextField from '@components/common/form/RichTextField';
import { Card, Col, Row } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React, { useEffect } from 'react';
import { FormattedMessage } from 'react-intl';

dayjs.extend(customParseFormat);

const JobProfileForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing }) => {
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

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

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
            companyId: dataDetail?.company?.id,
            joinAt: dataDetail?.joinAt ? dayjs(dataDetail.joinAt, DEFAULT_FORMAT) : null,
        });
    }, [dataDetail]);

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={onValuesChange}>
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
                            label={<FormattedMessage defaultMessage="Doanh nghiệp" />}
                            name="companyId"
                            options={allCompanyOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <TextField
                            name="jobTitle"
                            label={<FormattedMessage defaultMessage="Chức danh" />}
                            required
                            fieldProps={{ maxLength: 255 }}
                        />
                    </Col>
                    <Col span={12}>
                        <NumericField
                            name="grossSalary"
                            label={<FormattedMessage defaultMessage="Lương gộp (VND)" />}
                            min={0}
                            precision={0}
                            formatter={(value) => (value ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : value)}
                            parser={(value) => (value ? value.replace(/,/g, '') : value)}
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
