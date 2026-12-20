import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, SelectField, TextField } from '@components/cms';
import RichTextField from '@components/common/form/RichTextField';
import { Card, Col, Row } from 'antd';
import React, { useEffect } from 'react';
import { FormattedMessage } from 'react-intl';
import DocumentFileField from './DocumentFileField';

const ProjectDocumentForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing, fixedCompanyId }) => {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);

    const { data: projectOptions } = useFetch(apiConfig.project.autocomplete, {
        immediate: true,
        params: { page: 0, size: 1000, companyId: fixedCompanyId },
        mappingData: ({ data }) => data.content.map((item) => ({ value: item.id, label: item.name })),
    });

    // make sure the current project is selectable even if it is not in the autocomplete result
    const currentProject = dataDetail?.project;
    const allProjectOptions =
        currentProject && !projectOptions?.some((item) => item.value === currentProject.id)
            ? [{ value: currentProject.id, label: currentProject.name }, ...(projectOptions || [])]
            : projectOptions || [];

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    const handleSubmit = (values) => {
        // the uploader is set by the backend from the token, never sent from the form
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
            projectId: dataDetail?.project?.id,
        });
    }, [dataDetail]);

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={onValuesChange}>
            <Card className="card-form" bordered={false}>
                <Row gutter={10}>
                    <Col span={12}>
                        <SelectField
                            required
                            label={<FormattedMessage defaultMessage="Dự án" />}
                            name="projectId"
                            options={allProjectOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <TextField
                            name="name"
                            label={<FormattedMessage defaultMessage="Tên tài liệu" />}
                            required
                            fieldProps={{ maxLength: 255 }}
                        />
                    </Col>
                    <Col span={24}>
                        <DocumentFileField label={<FormattedMessage defaultMessage="Tệp tài liệu" />} />
                    </Col>
                    <Col span={24}>
                        <RichTextField name="description" label={<FormattedMessage defaultMessage="Mô tả" />} />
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

export default ProjectDocumentForm;
