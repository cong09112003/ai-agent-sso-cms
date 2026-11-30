import apiConfig from '@constants/apiConfig';
import ProjectMemberListPage from '.';
import ProjectMemberSavePage from './ProjectMemberSavePage';

export default {
    projectMemberListPage: {
        path: '/project-member',
        title: 'project member',
        auth: true,
        component: ProjectMemberListPage,
        permission: [apiConfig.projectMember.getList.permissionCode],
    },
    projectMemberSavePage: {
        path: '/project-member/:id',
        title: 'project member savebase',
        auth: true,
        component: ProjectMemberSavePage,
        permission: [
            apiConfig.projectMember.getById.permissionCode,
            apiConfig.projectMember.create.permissionCode,
            apiConfig.projectMember.update.permissionCode,
        ],
    },
};
