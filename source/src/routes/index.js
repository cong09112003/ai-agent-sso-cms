import { PageNotAllowed, PageNotFound } from '@components/cms';
import appRoutes from '@modules/app/routes';
import companyRoutes from '@modules/company/routes';
import customerRoutes from '@modules/customer/routes';
import jobGroupRoutes from '@modules/job-group/routes';
import jobPositionRoutes from '@modules/job-position/routes';
import jobProfileRoutes from '@modules/job-profile/routes';
import Dashboard from '@modules/entry';
import LoginPage, { GithubCallbackPage } from '@modules/login/index';
import managerRoutes from '@modules/manager/routes';
import ProfilePage from '@modules/profile/index';
import projectRoutes from '@modules/project/routes';
import projectDocumentRoutes from '@modules/project-document/routes';
import projectMemberRoutes from '@modules/project-member/routes';
import adminsRoutes from '@modules/user/routes';

/*
	auth
		+ null: access login and not login
		+ true: access login only
		+ false: access not login only
*/
const routes = {
    pageNotAllowed: {
        path: '/not-allowed',
        component: PageNotAllowed,
        auth: null,
        title: 'Page not allowed',
    },
    homePage: {
        path: '/',
        component: Dashboard,
        auth: true,
        title: 'Home',
    },
    loginPage: {
        path: '/login',
        component: LoginPage,
        auth: false,
        title: 'Login page',
    },
    githubCallbackPage: {
        path: '/login/github/callback',
        component: GithubCallbackPage,
        auth: false,
        title: 'GitHub login callback',
    },
    profilePage: {
        path: '/profile',
        component: ProfilePage,
        auth: true,
        title: 'Profile page',
    },
    ...adminsRoutes,
    ...managerRoutes,
    ...customerRoutes,
    ...companyRoutes,
    ...projectRoutes,
    ...jobGroupRoutes,
    ...jobPositionRoutes,
    ...jobProfileRoutes,
    ...projectMemberRoutes,
    ...projectDocumentRoutes,
    ...appRoutes,
    // keep this at last
    notFound: {
        component: PageNotFound,
        auth: null,
        title: 'Page not found',
        path: '*',
    },
};

export default routes;
