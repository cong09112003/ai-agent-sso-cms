import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, SelectField, TextField } from '@components/cms';
import RichTextField from '@components/common/form/RichTextField';
import { Card, Col, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { defineMessages } from 'react-intl';

const messages = defineMessages({
    company: 'Doanh nghiệp',
    jobGroup: 'Nhóm công việc',
    name: 'Tên vị trí công việc',
    description: 'Mô tả',
    status: 'Tình trạng',
});

const JobPositionForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing, fixedCompanyId }) => {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);
    const [companyId, setCompanyId] = useState(null);

    const { data: companyOptions } = useFetch(apiConfig.company.autocomplete, {
        immediate: true,
        params: { page: 0, size: 1000 },
        mappingData: ({ data }) => data.content.map((item) => ({ value: item.id, label: item.name })),
    });
    const { data: groupOptions, execute: fetchGroups } = useFetch(apiConfig.jobGroup.autocomplete, {
        mappingData: ({ data }) => data.content.map((item) => ({ value: item.id, label: item.name })),
    });

    // make sure the current company/group stay selectable even if they are not in the autocomplete result
    const withCurrent = (options, current) =>
        current && !options?.some((item) => item.value === current.id)
            ? [{ value: current.id, label: current.name }, ...(options || [])]
            : options || [];
    const allCompanyOptions = withCurrent(companyOptions, dataDetail?.company);
    const allGroupOptions =
        companyId && companyId === dataDetail?.company?.id
            ? withCurrent(groupOptions, dataDetail?.jobGroup)
            : groupOptions || [];

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    const handleSubmit = (values) => {
        const { companyId: _companyId, ...rest } = values;
        return mixinFuncs.handleSubmit(rest);
    };

    useEffect(() => {
        if (companyId) {
            fetchGroups({ params: { companyId, page: 0, size: 1000 } });
        }
    }, [companyId]);

    const handleValuesChange = (changedValues, allValues) => {
        if (changedValues.companyId !== undefined) {
            form.setFieldsValue({ jobGroupId: undefined });
            setCompanyId(changedValues.companyId || null);
        }
        onValuesChange(changedValues, allValues);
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
            jobGroupId: dataDetail?.jobGroup?.id,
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
                            disabled={!!fixedCompanyId}
                            label={translate.formatMessage(messages.company)}
                            name="companyId"
                            options={allCompanyOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={!companyId}
                            label={translate.formatMessage(messages.jobGroup)}
                            name="jobGroupId"
                            options={allGroupOptions}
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

export default JobPositionForm;
