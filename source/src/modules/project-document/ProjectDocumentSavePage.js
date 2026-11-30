import apiConfig from '@constants/apiConfig';
import useSaveBase from '@hooks/useSaveBase';
import useTranslate from '@hooks/useTranslate';
import { PageWrapper } from '@components/cms';
import { showErrorMessage } from '@services/notifyService';
import React from 'react';
import { defineMessages } from 'react-intl';
import ProjectDocumentForm from './ProjectDocumentForm';
import routes from './routes';

const message = defineMessages({
    objectName: 'Tài liệu dự án',
});

const ProjectDocumentSavePage = () => {
    const translate = useTranslate();

    const { detail, mixinFuncs, setIsChangedFormValues, isEditing, title, setSubmit } = useSaveBase({
        apiConfig: {
            getById: apiConfig.projectDocument.getById,
            create: apiConfig.projectDocument.create,
            update: apiConfig.projectDocument.update,
        },
        options: {
            getListUrl: routes.projectDocumentListPage.path,
            objectName: translate.formatMessage(message.objectName),
        },
        override: (funcs) => {
            funcs.prepareUpdateData = (data) => {
                return {
                    ...data,
                    id: detail.id,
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
                    path: routes.projectDocumentListPage.path,
                },
                { breadcrumbName: title },
            ]}
        >
            <ProjectDocumentForm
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

export default ProjectDocumentSavePage;
