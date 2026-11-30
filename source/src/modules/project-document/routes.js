import apiConfig from '@constants/apiConfig';
import ProjectDocumentListPage from '.';
import ProjectDocumentSavePage from './ProjectDocumentSavePage';

export default {
    projectDocumentListPage: {
        path: '/project-document',
        title: 'project document',
        auth: true,
        component: ProjectDocumentListPage,
        permission: [apiConfig.projectDocument.getList.permissionCode],
    },
    projectDocumentSavePage: {
        path: '/project-document/:id',
        title: 'project document savebase',
        auth: true,
        component: ProjectDocumentSavePage,
        permission: [
            apiConfig.projectDocument.getById.permissionCode,
            apiConfig.projectDocument.create.permissionCode,
            apiConfig.projectDocument.update.permissionCode,
        ],
    },
};
