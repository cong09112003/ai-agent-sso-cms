import apiConfig from '@constants/apiConfig';
import useSaveBase from '@hooks/useSaveBase';
import useTranslate from '@hooks/useTranslate';
import { PageWrapper } from '@components/cms';
import { showErrorMessage } from '@services/notifyService';
import React from 'react';
import { defineMessages } from 'react-intl';
import JobProfileForm from './JobProfileForm';
import routes from './routes';

const message = defineMessages({
    objectName: 'Hồ sơ công việc',
});

const JobProfileSavePage = () => {
    const translate = useTranslate();

    const { detail, mixinFuncs, setIsChangedFormValues, isEditing, title, setSubmit } = useSaveBase({
        apiConfig: {
            getById: apiConfig.jobProfile.getById,
            create: apiConfig.jobProfile.create,
            update: apiConfig.jobProfile.update,
        },
        options: {
            getListUrl: routes.jobProfileListPage.path,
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
                { breadcrumbName: translate.formatMessage(message.objectName), path: routes.jobProfileListPage.path },
                { breadcrumbName: title },
            ]}
        >
            <JobProfileForm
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

export default JobProfileSavePage;
