import apiConfig from '@constants/apiConfig';
import useQueryParams from '@hooks/useQueryParams';
import useTranslate from '@hooks/useTranslate';
import useValidatePermission from '@hooks/useValidatePermission';
import { PageWrapper } from '@components/cms';
import JobGroupListPage from '@modules/job-group';
import JobPositionListPage from '@modules/job-position';
import JobProfileListPage from '@modules/job-profile';
import ProjectListPage from '@modules/project';
import ProjectDocumentListPage from '@modules/project-document';
import ProjectMemberListPage from '@modules/project-member';
import routes from '@routes';
import { getCompanyContext } from '@utils/companyContext';
import { Tabs } from 'antd';
import React, { useState } from 'react';
import { defineMessages } from 'react-intl';
import { Navigate, useLocation } from 'react-router-dom';

const messageIntl = defineMessages({
    company: 'Doanh nghiệp',
    jobGroup: 'Nhóm công việc',
    jobPosition: 'Vị trí công việc',
    project: 'Dự án',
    jobProfile: 'Hồ sơ công việc',
    projectMember: 'Thành viên dự án',
    projectDocument: 'Tài liệu dự án',
});

const CompanyTabs = () => {
    const translate = useTranslate();
    const location = useLocation();
    const validatePermission = useValidatePermission();
    const { setQueryParams } = useQueryParams();
    const { companyId, companyName } = getCompanyContext(location);

    const tabItems = [
        {
            key: 'jobGroup',
            label: translate.formatMessage(messageIntl.jobGroup),
            permission: apiConfig.jobGroup.getList.permissionCode,
            children: (
                <JobGroupListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.jobGroupSavePage.path}
                />
            ),
        },
        {
            key: 'jobPosition',
            label: translate.formatMessage(messageIntl.jobPosition),
            permission: apiConfig.jobPosition.getList.permissionCode,
            children: (
                <JobPositionListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.jobPositionSavePage.path}
                />
            ),
        },
        {
            key: 'project',
            label: translate.formatMessage(messageIntl.project),
            permission: apiConfig.project.getList.permissionCode,
            children: (
                <ProjectListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.projectSavePage.path}
                />
            ),
        },
        {
            key: 'jobProfile',
            label: translate.formatMessage(messageIntl.jobProfile),
            permission: apiConfig.jobProfile.getList.permissionCode,
            children: (
                <JobProfileListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.jobProfileSavePage.path}
                />
            ),
        },
        {
            key: 'projectMember',
            label: translate.formatMessage(messageIntl.projectMember),
            permission: apiConfig.projectMember.getList.permissionCode,
            children: (
                <ProjectMemberListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.projectMemberSavePage.path}
                />
            ),
        },
        {
            key: 'projectDocument',
            label: translate.formatMessage(messageIntl.projectDocument),
            permission: apiConfig.projectDocument.getList.permissionCode,
            children: (
                <ProjectDocumentListPage
                    companyId={companyId}
                    companyName={companyName}
                    savePath={routes.projectDocumentSavePage.path}
                />
            ),
        },
    ].filter((item) => validatePermission([item.permission]));

    const [activeTab, setActiveTab] = useState(localStorage.getItem(routes.companyTabPage.keyActiveTab));
    const currentTab = tabItems.some((item) => item.key === activeTab) ? activeTab : tabItems[0]?.key;

    // opened without a company (bookmark or typed URL): go back to the company list
    if (!companyId) return <Navigate to={routes.companyListPage.path} replace />;

    const handleTabClick = (key) => {
        setActiveTab(key);
        localStorage.setItem(routes.companyTabPage.keyActiveTab, key);
        // drop the search filters of the previous tab, keep only the company
        setQueryParams({ companyId, companyName });
    };

    return (
        <PageWrapper
            routes={[
                { breadcrumbName: translate.formatMessage(messageIntl.company), path: routes.companyListPage.path },
                { breadcrumbName: companyName },
            ]}
        >
            <Tabs type="card" onTabClick={handleTabClick} destroyInactiveTabPane activeKey={currentTab} items={tabItems} />
        </PageWrapper>
    );
};

export default CompanyTabs;
