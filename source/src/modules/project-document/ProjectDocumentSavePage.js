import apiConfig from '@constants/apiConfig';
import useSaveBase from '@hooks/useSaveBase';
import useTranslate from '@hooks/useTranslate';
import { PageWrapper } from '@components/cms';
import { showErrorMessage } from '@services/notifyService';
import { getCompanyBreadcrumbs, getCompanyContext, getCompanyTabsUrl } from '@utils/companyContext';
import React from 'react';
import { defineMessages } from 'react-intl';
import { useLocation } from 'react-router-dom';
import ProjectDocumentForm from './ProjectDocumentForm';
import routes from './routes';

const message = defineMessages({
    company: 'Doanh nghiệp',
    objectName: 'Tài liệu dự án',
});

const ProjectDocumentSavePage = () => {
    const translate = useTranslate();
    const location = useLocation();
    // set when the page is opened from a company tab
    const companyContext = getCompanyContext(location);
    const { companyId } = companyContext;

    const { detail, mixinFuncs, setIsChangedFormValues, isEditing, title, setSubmit } = useSaveBase({
        apiConfig: {
            getById: apiConfig.projectDocument.getById,
            create: apiConfig.projectDocument.create,
            update: apiConfig.projectDocument.update,
        },
        options: {
            getListUrl: companyId ? getCompanyTabsUrl(companyContext) : routes.projectDocumentListPage.path,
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
                ...(companyId ? getCompanyBreadcrumbs(companyContext, translate.formatMessage(message.company)) : [{
                    breadcrumbName: translate.formatMessage(message.objectName),
                    path: routes.projectDocumentListPage.path,
                }]),
                { breadcrumbName: title },
            ]}
        >
            <ProjectDocumentForm
                fixedCompanyId={companyId ? Number(companyId) : undefined}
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
