import apiConfig from '@constants/apiConfig';
import JobPositionListPage from '.';
import JobPositionSavePage from './JobPositionSavePage';

export default {
    jobPositionListPage: {
        path: '/job-position',
        title: 'job position',
        auth: true,
        component: JobPositionListPage,
        permission: [apiConfig.jobPosition.getList.permissionCode],
    },
    jobPositionSavePage: {
        path: '/job-position/:id',
        title: 'job position savebase',
        auth: true,
        component: JobPositionSavePage,
        permission: [
            apiConfig.jobPosition.getById.permissionCode,
            apiConfig.jobPosition.create.permissionCode,
            apiConfig.jobPosition.update.permissionCode,
        ],
    },
};
