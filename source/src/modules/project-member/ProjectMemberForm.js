import apiConfig from '@constants/apiConfig';
import { statusOptions } from '@constants/masterData';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import { BaseForm, BooleanField, SelectField } from '@components/cms';
import { Card, Col, Form, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { FormattedMessage } from 'react-intl';

const jobProfileLabel = (item) =>
    [item.account?.fullName || item.account?.username, item.jobPosition?.name].filter(Boolean).join(' - ');

const ProjectMemberForm = ({ formId, actions, dataDetail, onSubmit, setIsChangedFormValues, isEditing, fixedCompanyId }) => {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);
    const [jobProfileOptions, setJobProfileOptions] = useState([]);

    // the project list carries the company of each project (the project auto-complete does not)
    const { data: projectOptions } = useFetch(apiConfig.project.getList, {
        immediate: true,
        params: { page: 0, size: 1000, companyId: fixedCompanyId },
        mappingData: ({ data }) =>
            data.content.map((item) => ({ value: item.id, label: item.name, companyId: item.company?.id })),
    });
    const { execute: executeJobProfiles, loading: loadingJobProfiles } = useFetch(apiConfig.jobProfile.autocomplete);

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    // job profiles are limited to the company of the chosen project (the backend rejects other companies)
    const loadJobProfiles = (companyId) => {
        if (!companyId) {
            setJobProfileOptions([]);
            return;
        }
        executeJobProfiles({
            params: { companyId, page: 0, size: 1000 },
            onCompleted: (response) =>
                setJobProfileOptions(
                    (response.data?.content || []).map((item) => ({ value: item.id, label: jobProfileLabel(item) })),
                ),
            onError: () => setJobProfileOptions([]),
        });
    };

    const onProjectChange = (projectId) => {
        form.setFieldsValue({ jobProfileId: undefined });
        loadJobProfiles(projectOptions?.find((item) => item.value === projectId)?.companyId);
    };

    const handleSubmit = (values) => {
        return mixinFuncs.handleSubmit({
            ...values,
            isManager: !!values.isManager,
        });
    };

    const selectedProjectId = Form.useWatch('projectId', form);

    useEffect(() => {
        if (!isEditing) {
            form.setFieldsValue({
                status: statusValues[0].value,
                isManager: false,
            });
        }
    }, [isEditing]);

    useEffect(() => {
        form.setFieldsValue({
            ...dataDetail,
            projectId: dataDetail?.project?.id,
            jobProfileId: dataDetail?.jobProfile?.id,
        });
    }, [dataDetail]);

    // read-only display options for the edit mode (project and job profile cannot change)
    const currentProjectOption = dataDetail?.project
        ? [{ value: dataDetail.project.id, label: dataDetail.project.name }]
        : [];
    const currentJobProfileOption = dataDetail?.jobProfile
        ? [{ value: dataDetail.jobProfile.id, label: jobProfileLabel(dataDetail.jobProfile) }]
        : [];

    return (
        <BaseForm id={formId} onFinish={handleSubmit} form={form} onValuesChange={onValuesChange}>
            <Card className="card-form" bordered={false}>
                <Row gutter={10}>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={isEditing}
                            label={<FormattedMessage defaultMessage="Dự án" />}
                            name="projectId"
                            options={isEditing ? currentProjectOption : projectOptions || []}
                            onChange={onProjectChange}
                        />
                    </Col>
                    <Col span={12}>
                        <SelectField
                            required
                            disabled={isEditing || !selectedProjectId}
                            loading={loadingJobProfiles}
                            label={<FormattedMessage defaultMessage="Hồ sơ công việc" />}
                            name="jobProfileId"
                            options={isEditing ? currentJobProfileOption : jobProfileOptions}
                        />
                    </Col>
                    <Col span={12}>
                        <BooleanField
                            name="isManager"
                            label={<FormattedMessage defaultMessage="Quản lý dự án" />}
                            labelAlign="flex-start"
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

export default ProjectMemberForm;
