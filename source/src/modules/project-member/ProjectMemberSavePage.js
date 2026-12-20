import apiConfig from '@constants/apiConfig';
import useSaveBase from '@hooks/useSaveBase';
import useTranslate from '@hooks/useTranslate';
import { PageWrapper } from '@components/cms';
import { showErrorMessage } from '@services/notifyService';
import { getCompanyBreadcrumbs, getCompanyContext, getCompanyTabsUrl } from '@utils/companyContext';
import React from 'react';
import { defineMessages } from 'react-intl';
import { useLocation } from 'react-router-dom';
import ProjectMemberForm from './ProjectMemberForm';
import routes from './routes';

const message = defineMessages({
    company: 'Doanh nghiệp',
    objectName: 'Thành viên dự án',
});

const ProjectMemberSavePage = () => {
    const translate = useTranslate();
    const location = useLocation();
    // set when the page is opened from a company tab
    const companyContext = getCompanyContext(location);
    const { companyId } = companyContext;

    const { detail, mixinFuncs, setIsChangedFormValues, isEditing, title, setSubmit } = useSaveBase({
        apiConfig: {
            getById: apiConfig.projectMember.getById,
            create: apiConfig.projectMember.create,
            update: apiConfig.projectMember.update,
        },
        options: {
            getListUrl: companyId ? getCompanyTabsUrl(companyContext) : routes.projectMemberListPage.path,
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
                ...(companyId ? getCompanyBreadcrumbs(companyContext, translate.formatMessage(message.company)) : [{
                    breadcrumbName: translate.formatMessage(message.objectName),
                    path: routes.projectMemberListPage.path,
                }]),
                { breadcrumbName: title },
            ]}
        >
            <ProjectMemberForm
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

export default ProjectMemberSavePage;
