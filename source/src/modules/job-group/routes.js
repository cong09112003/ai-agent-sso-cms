import apiConfig from '@constants/apiConfig';
import JobGroupListPage from '.';
import JobGroupSavePage from './JobGroupSavePage';

export default {
    jobGroupListPage: {
        path: '/job-group',
        title: 'job group',
        auth: true,
        component: JobGroupListPage,
        permission: [apiConfig.jobGroup.getList.permissionCode],
    },
    jobGroupSavePage: {
        path: '/job-group/:id',
        title: 'job group savebase',
        auth: true,
        component: JobGroupSavePage,
        permission: [
            apiConfig.jobGroup.getById.permissionCode,
            apiConfig.jobGroup.create.permissionCode,
            apiConfig.jobGroup.update.permissionCode,
        ],
    },
};
