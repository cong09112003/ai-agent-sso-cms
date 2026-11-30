import { UserOutlined } from '@ant-design/icons';
import { DATE_FORMAT_DISPLAY, DEFAULT_FORMAT, DEFAULT_TABLE_ITEM_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { FieldTypes } from '@constants/formConfig';
import { statusOptions } from '@constants/masterData';
import useFetch from '@hooks/useFetch';
import useListBase from '@hooks/useListBase';
import useTranslate from '@hooks/useTranslate';
import { BaseTable, ListPage, PageWrapper } from '@components/cms';
import { MaskedValue } from '@components/common/form/MaskedNumberField';
import SsoAvatar from '@components/common/SsoAvatar';
import { orderNumber } from '@utils';
import { Space, Tag } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React from 'react';
import { defineMessages, FormattedMessage } from 'react-intl';

dayjs.extend(customParseFormat);

const messageIntl = defineMessages({
    objectName: 'Hồ sơ công việc',
    searchAccount: 'Tài khoản',
    searchCompany: 'Doanh nghiệp',
    searchJobGroup: 'Nhóm công việc',
    searchJobPosition: 'Vị trí công việc',
    colGroupPosition: 'Nhóm / Vị trí',
    searchIsPermanent: 'Loại hợp đồng',
    searchStatus: 'Tình trạng',
    permanent: 'Chính thức',
    notPermanent: 'Không chính thức',
});

function JobProfileListPage() {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);
    const { data, mixinFuncs, queryFilter, loading, pagination, changePagination } = useListBase({
        apiConfig: apiConfig.jobProfile,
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
            title: <FormattedMessage defaultMessage="Tài khoản" />,
            dataIndex: 'account',
            key: 'account',
            render: (account) => (
                <Space>
                    <SsoAvatar size="large" icon={<UserOutlined />} filePath={account?.avatarPath} />
                    <span>{account?.fullName || account?.username}</span>
                </Space>
            ),
        },
        {
            title: <FormattedMessage defaultMessage="Doanh nghiệp" />,
            dataIndex: ['company', 'name'],
            key: 'company',
        },
        {
            title: translate.formatMessage(messageIntl.colGroupPosition),
            key: 'jobPosition',
            render: (_, record) =>
                [record.jobGroup?.name, record.jobPosition?.name].filter(Boolean).join(' / '),
        },
        {
            title: <FormattedMessage defaultMessage="Lương gộp" />,
            dataIndex: 'grossSalary',
            key: 'grossSalary',
            align: 'right',
            width: 160,
            render: (grossSalary) => <MaskedValue value={grossSalary} />,
        },
        {
            title: <FormattedMessage defaultMessage="Ngày vào làm" />,
            dataIndex: 'joinAt',
            key: 'joinAt',
            width: 130,
            render: (joinAt) => (joinAt ? dayjs(joinAt, DEFAULT_FORMAT).format(DATE_FORMAT_DISPLAY) : null),
        },
        {
            title: <FormattedMessage defaultMessage="Loại hợp đồng" />,
            dataIndex: 'isPermanent',
            key: 'isPermanent',
            align: 'center',
            width: 150,
            render: (isPermanent) => (
                <Tag color={isPermanent ? 'green' : 'default'}>
                    {translate.formatMessage(isPermanent ? messageIntl.permanent : messageIntl.notPermanent)}
                </Tag>
            ),
        },
        mixinFuncs.renderStatusColumn({ width: '100px' }),
        mixinFuncs.renderActionColumn({ edit: true, delete: true }, { width: '120px', fixed: 'right' }),
    ];

    const searchFields = [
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
            key: 'companyId',
            placeholder: translate.formatMessage(messageIntl.searchCompany),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.company.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.name }),
            searchParams: (text) => ({ name: text }),
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'jobGroupId',
            placeholder: translate.formatMessage(messageIntl.searchJobGroup),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.jobGroup.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.name }),
            searchParams: (text) => ({ keyword: text, companyId: queryFilter?.companyId }),
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'jobPositionId',
            placeholder: translate.formatMessage(messageIntl.searchJobPosition),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.jobPosition.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.name }),
            searchParams: (text) => ({
                keyword: text,
                companyId: queryFilter?.companyId,
                jobGroupId: queryFilter?.jobGroupId,
            }),
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'isPermanent',
            submitOnChanged: true,
            placeholder: translate.formatMessage(messageIntl.searchIsPermanent),
            type: FieldTypes.SELECT,
            options: [
                { value: true, label: translate.formatMessage(messageIntl.permanent) },
                { value: false, label: translate.formatMessage(messageIntl.notPermanent) },
            ],
        },
        {
            key: 'status',
            submitOnChanged: true,
            placeholder: translate.formatMessage(messageIntl.searchStatus),
            type: FieldTypes.SELECT,
            options: statusValues,
        },
    ];

    return (
        <PageWrapper routes={[{ breadcrumbName: translate.formatMessage(messageIntl.objectName) }]}>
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
        </PageWrapper>
    );
}

export default JobProfileListPage;
