import { UserOutlined } from '@ant-design/icons';
import { DEFAULT_TABLE_ITEM_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { FieldTypes } from '@constants/formConfig';
import useFetch from '@hooks/useFetch';
import useListBase from '@hooks/useListBase';
import useTranslate from '@hooks/useTranslate';
import { BaseTable, ListPage } from '@components/cms';
import OptionalPageWrapper from '@components/common/OptionalPageWrapper';
import SsoAvatar from '@components/common/SsoAvatar';
import { orderNumber } from '@utils';
import { applyCompanyListOverrides } from '@utils/companyContext';
import { Space, Tag } from 'antd';
import React from 'react';
import { defineMessages, FormattedMessage } from 'react-intl';

const messageIntl = defineMessages({
    objectName: 'Thành viên dự án',
    searchProject: 'Dự án',
    searchAccount: 'Tài khoản',
    searchIsManager: 'Vai trò',
    manager: 'Quản lý',
    member: 'Thành viên',
});

function ProjectMemberListPage({ companyId, companyName, savePath }) {
    const translate = useTranslate();
    const { data, mixinFuncs, queryFilter, loading, pagination, changePagination } = useListBase({
        apiConfig: apiConfig.projectMember,
        options: {
            pageSize: DEFAULT_TABLE_ITEM_SIZE,
            objectName: translate.formatMessage(messageIntl.objectName),
        },
        override: (funcs) => {
            funcs.mappingData = (response) => {
                if (response.result === true) {
                    return {
                        data: response.data.content,
                        total: response.data.totalElements,
                    };
                }
            };
            applyCompanyListOverrides(funcs, { companyId, companyName, savePath });
        },
    });

    const columns = [
        {
            title: '#',
            dataIndex: 'index',
            key: 'index',
            align: 'center',
            width: 60,
            render: (text, record, index) => orderNumber(pagination, index),
        },
        {
            title: <FormattedMessage defaultMessage="Thành viên" />,
            dataIndex: ['jobProfile', 'account'],
            key: 'member',
            render: (account) => (
                <Space>
                    <SsoAvatar size="large" icon={<UserOutlined />} filePath={account?.avatarPath} />
                    <span>{account?.fullName || account?.username}</span>
                </Space>
            ),
        },
        {
            title: <FormattedMessage defaultMessage="Chức danh" />,
            dataIndex: ['jobProfile', 'jobPosition', 'name'],
            key: 'jobPosition',
        },
        !companyId && {
            title: <FormattedMessage defaultMessage="Doanh nghiệp" />,
            dataIndex: ['jobProfile', 'company', 'name'],
            key: 'company',
        },
        {
            title: <FormattedMessage defaultMessage="Dự án" />,
            dataIndex: ['project', 'name'],
            key: 'project',
        },
        {
            title: <FormattedMessage defaultMessage="Vai trò" />,
            dataIndex: 'isManager',
            key: 'isManager',
            align: 'center',
            width: 130,
            render: (isManager) => (
                <Tag color={isManager ? 'blue' : 'default'}>
                    {translate.formatMessage(isManager ? messageIntl.manager : messageIntl.member)}
                </Tag>
            ),
        },
        mixinFuncs.renderStatusColumn({ width: '100px' }),
        mixinFuncs.renderActionColumn({ edit: true, delete: true }, { width: '120px', fixed: 'right' }),
    ].filter(Boolean);

    const searchFields = [
        {
            key: 'projectId',
            placeholder: translate.formatMessage(messageIntl.searchProject),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.project.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.name }),
            searchParams: (text) => ({ name: text, companyId }),
            initialSearchParams: companyId ? { companyId } : undefined,
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'accountId',
            placeholder: translate.formatMessage(messageIntl.searchAccount),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.account.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.fullName || item.username }),
            searchParams: (text) => ({ fullName: text }),
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'isManager',
            submitOnChanged: true,
            placeholder: translate.formatMessage(messageIntl.searchIsManager),
            type: FieldTypes.SELECT,
            options: [
                { value: true, label: translate.formatMessage(messageIntl.manager) },
                { value: false, label: translate.formatMessage(messageIntl.member) },
            ],
        },
    ].filter(Boolean);

    return (
        <OptionalPageWrapper embedded={!!companyId} routes={[{ breadcrumbName: translate.formatMessage(messageIntl.objectName) }]}>
            <ListPage
                searchForm={mixinFuncs.renderSearchForm({ fields: searchFields, initialValues: queryFilter })}
                actionBar={mixinFuncs.renderActionBar()}
                baseTable={
                    <BaseTable
                        onChange={changePagination}
                        pagination={pagination}
                        loading={loading}
                        dataSource={data}
                        columns={columns}
                        scroll={{ x: 'max-content' }}
                    />
                }
            />
        </OptionalPageWrapper>
    );
}

export default ProjectMemberListPage;
