import apiConfig from '@constants/apiConfig';
import JobProfileListPage from '.';
import JobProfileSavePage from './JobProfileSavePage';

export default {
    jobProfileListPage: {
        path: '/job-profile',
        title: 'job profile',
        auth: true,
        component: JobProfileListPage,
        permission: [apiConfig.jobProfile.getList.permissionCode],
    },
    jobProfileSavePage: {
        path: '/job-profile/:id',
        title: 'job profile savebase',
        auth: true,
        component: JobProfileSavePage,
        permission: [
            apiConfig.jobProfile.getById.permissionCode,
            apiConfig.jobProfile.create.permissionCode,
            apiConfig.jobProfile.update.permissionCode,
        ],
    },
};
