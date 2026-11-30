import { AppstoreOutlined, BankOutlined, ControlOutlined, UserOutlined } from '@ant-design/icons';
import routes from '@routes';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import apiConfig from './apiConfig';

export const navMenuConfig = [
    {
        label: <FormattedMessage defaultMessage="Quản lý tài khoản" />,
        key: 'quan-ly-tai-khoan',
        icon: <UserOutlined size={16} />,
        children: [
            {
                label: <FormattedMessage defaultMessage="Quản lí tài khoản" />,
                key: 'manager',
                path: routes.managerListPage.path,
                permission: [apiConfig.user.getList.permissionCode],
            },
        ],
    },
    {
        label: <FormattedMessage defaultMessage="Quản lí ứng dụng" />,
        key: 'quan-ly-du-an',
        icon: <AppstoreOutlined size={16} />,
        children: [
            {
                label: <FormattedMessage defaultMessage="Quản lí ứng dụng" />,
                key: 'project',
                path: routes.AppListPage.path,
                permission: [apiConfig.app.getList.permissionCode],
            },
        ],
    },

    {
        label: <FormattedMessage defaultMessage="Quản lý doanh nghiệp" />,
        key: 'quan-ly-doanh-nghiep',
        icon: <BankOutlined size={16} />,
        children: [
            {
                label: <FormattedMessage defaultMessage="Quản lý doanh nghiệp" />,
                key: 'company',
                path: routes.companyListPage.path,
                permission: [apiConfig.company.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Nhóm công việc" />,
                key: 'job-group',
                path: routes.jobGroupListPage.path,
                permission: [apiConfig.jobGroup.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Vị trí công việc" />,
                key: 'job-position',
                path: routes.jobPositionListPage.path,
                permission: [apiConfig.jobPosition.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Quản lý dự án" />,
                key: 'project-management',
                path: routes.projectListPage.path,
                permission: [apiConfig.project.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Hồ sơ công việc" />,
                key: 'job-profile',
                path: routes.jobProfileListPage.path,
                permission: [apiConfig.jobProfile.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Thành viên dự án" />,
                key: 'project-member',
                path: routes.projectMemberListPage.path,
                permission: [apiConfig.projectMember.getList.permissionCode],
            },
            {
                label: <FormattedMessage defaultMessage="Tài liệu dự án" />,
                key: 'project-document',
                path: routes.projectDocumentListPage.path,
                permission: [apiConfig.projectDocument.getList.permissionCode],
            },
        ],
    },

    // {
    //     label: <FormattedMessage defaultMessage="Hệ thống" />,
    //     key: 'system-management',
    //     icon: <ControlOutlined />,
    //     children: [
    //         {
    //             label: <FormattedMessage defaultMessage="Quyền hạn" />,
    //             key: 'role',
    //             path: routes.groupPermissionPage.path,
    //             permission: [apiConfig.groupPermission.getGroupList.permissionCode],
    //         },
    //     ],
    // },
    // {
    //     label: <FormattedMessage defaultMessage="Quản lí khách hàng" />,
    //     key: 'quan-ly-khach-hang',
    //     icon: <UsergroupAddOutlined size={16} />,
    //     children: [

    //     ],
    // },
    // {
    //     label: <FormattedMessage defaultMessage="Quản lý đơn hàng" />,
    //     key: 'quan-ly-don-hang',
    //     icon: <IconTruckDelivery size={16} />,
    //     children: [
    //         {
    //             label: <FormattedMessage defaultMessage="Đơn hàng" />,
    //             key: 'order',
    //             path: routes.orderListPage.path,

    //         },
    //     ],
    // },
];