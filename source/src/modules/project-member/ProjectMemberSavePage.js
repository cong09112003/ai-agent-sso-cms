import apiConfig from '@constants/apiConfig';
import useSaveBase from '@hooks/useSaveBase';
import useTranslate from '@hooks/useTranslate';
import { PageWrapper } from '@components/cms';
import { showErrorMessage } from '@services/notifyService';
import React from 'react';
import { defineMessages } from 'react-intl';
import ProjectMemberForm from './ProjectMemberForm';
import routes from './routes';

const message = defineMessages({
    objectName: 'Thành viên dự án',
});

const ProjectMemberSavePage = () => {
    const translate = useTranslate();

    const { detail, mixinFuncs, setIsChangedFormValues, isEditing, title, setSubmit } = useSaveBase({
        apiConfig: {
            getById: apiConfig.projectMember.getById,
            create: apiConfig.projectMember.create,
            update: apiConfig.projectMember.update,
        },
        options: {
            getListUrl: routes.projectMemberListPage.path,
            objectName: translate.formatMessage(message.objectName),
        },
        override: (funcs) => {
            funcs.prepareUpdateData = (data) => {
                // project and job profile are immutable: the update only takes id, isManager, status
                return {
                    id: detail.id,
                    isManager: data.isManager,
                    status: data.status,
                };
            };
            funcs.prepareCreateData = (data) => {
                return {
                    ...data,
                };
            };
            funcs.onSaveError = (err) => {
                mixinFuncs.handleShowErrorMessage(err, showErrorMessage);
                setSubmit(false);
            };
        },
    });

    return (
        <PageWrapper
            routes={[
                {
                    breadcrumbName: translate.formatMessage(message.objectName),
                    path: routes.projectMemberListPage.path,
                },
                { breadcrumbName: title },
            ]}
        >
            <ProjectMemberForm
                setIsChangedFormValues={setIsChangedFormValues}
                dataDetail={detail ? detail : {}}
                formId={mixinFuncs.getFormId()}
                isEditing={isEditing}
                actions={mixinFuncs.renderActions()}
                onSubmit={mixinFuncs.onSave}
            />
        </PageWrapper>
    );
};

export default ProjectMemberSavePage;
