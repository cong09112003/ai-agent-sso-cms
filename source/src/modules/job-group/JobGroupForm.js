import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, SelectField, TextField } from '@components/cms';
import RichTextField from '@components/common/form/RichTextField';
import { Card, Col, Row } from 'antd';
import React, { useEffect } from 'react';
import { defineMessages } from 'react-intl';

const messages = defineMessages({
    company: 'Doanh nghiệp',
    name: 'Tên nhóm công việc',
    description: 'Mô tả',
    status: 'Tình trạng',
});

const JobGroupForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing, fixedCompanyId }) => {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);

    const { data: companyOptions } = useFetch(apiConfig.company.autocomplete, {
        immediate: true,
        params: { page: 0, size: 1000 },
        mappingData: ({ data }) => data.content.map((item) => ({ value: item.id, label: item.name })),
    });

    // make sure the current company is selectable even if it is not in the first page of the autocomplete
    const currentCompany = dataDetail?.company;
    const allCompanyOptions =
        currentCompany && !companyOptions?.some((item) => item.value === currentCompany.id)
            ? [{ value: currentCompany.id, label: currentCompany.name }, ...(companyOptions || [])]
            : companyOptions || [];

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    const handleSubmit = (values) => {
        return mixinFuncs.handleSubmit({ ...values });
    };

    useEffect(() => {
        if (!isEditing) {
            form.setFieldsValue({
                status: statusValues[0].value,
            });
        }
    }, [isEditing]);

    useEffect(() => {
        form.setFieldsValue({
            ...dataDetail,
            companyId: dataDetail?.company?.id || fixedCompanyId,
        });
    }, [dataDetail]);

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={onValuesChange}>
            <Card className="card-form" bordered={false}>
                <Row gutter={10}>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={isEditing || !!fixedCompanyId}
                            label={translate.formatMessage(messages.company)}
                            name="companyId"
                            options={allCompanyOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <TextField
                            name="name"
                            label={translate.formatMessage(messages.name)}
                            required
                            fieldProps={{ maxLength: 255 }}
                        />
                    </Col>
                    <Col span={24}>
                        <RichTextField name="description" label={translate.formatMessage(messages.description)} />
                    </Col>
                    {isEditing && (
                        <Col span={12}>
                            <SelectField
                                required
                                label={translate.formatMessage(messages.status)}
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

export default JobGroupForm;
