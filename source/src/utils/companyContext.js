// Helpers for the company "Quản lý" tabs page (/company/manage) and the list/save pages opened from it.
import routes from '@routes';
import { generatePath } from 'react-router-dom';

const buildQuery = ({ companyId, companyName }) =>
    `?companyId=${encodeURIComponent(companyId)}&companyName=${encodeURIComponent(companyName || '')}`;

// reads the company the page was opened for from the URL query (empty values when opened standalone)
export const getCompanyContext = (location) => {
    const searchParams = new URLSearchParams(location?.search);
    const companyId = searchParams.get('companyId');
    const companyName = searchParams.get('companyName');
    return { companyId, companyName, query: companyId ? buildQuery({ companyId, companyName }) : '' };
};

export const getCompanyTabsUrl = ({ companyId, companyName }) =>
    `${routes.companyTabPage.path}${buildQuery({ companyId, companyName })}`;

export const getCompanyBreadcrumbs = (companyContext, companyLabel) => [
    { breadcrumbName: companyLabel, path: routes.companyListPage.path },
    { breadcrumbName: companyContext.companyName, path: getCompanyTabsUrl(companyContext) },
];

// list pages embedded in a company tab: always filter by the company and keep it in the URL
export const applyCompanyListOverrides = (funcs, { companyId, companyName, savePath }) => {
    if (!companyId) return;
    const query = buildQuery({ companyId, companyName });
    const prepareGetListParams = funcs.prepareGetListParams;

    funcs.prepareGetListParams = (filter) => {
        const params = { ...filter, companyId };
        delete params.companyName;
        return prepareGetListParams(params);
    };
    funcs.changeFilter = (filter) => {
        const params = new URLSearchParams();
        Object.entries({ ...filter, companyId, companyName }).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') params.set(key, value);
        });
        funcs.setQueryParams(params);
    };
    funcs.getCreateLink = () => `${generatePath(savePath, { id: 'create' })}${query}`;
    funcs.getItemDetailLink = (dataRow) => `${generatePath(savePath, { id: dataRow.id })}${query}`;
};
