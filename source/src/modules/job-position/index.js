import { DEFAULT_TABLE_ITEM_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { FieldTypes } from '@constants/formConfig';
import { statusOptions } from '@constants/masterData';
import useFetch from '@hooks/useFetch';
import useListBase from '@hooks/useListBase';
import useTranslate from '@hooks/useTranslate';
import { BaseTable, ListPage, PageWrapper } from '@components/cms';
import { orderNumber } from '@utils';
import React from 'react';
import { defineMessages } from 'react-intl';

const messageIntl = defineMessages({
    objectName: 'Vị trí công việc',
    searchCompany: 'Doanh nghiệp',
    searchGroup: 'Nhóm công việc',
    searchName: 'Tên vị trí công việc',
    searchStatus: 'Tình trạng',
    colName: 'Tên vị trí công việc',
    colGroup: 'Nhóm công việc',
    colCompany: 'Doanh nghiệp',
});

function JobPositionListPage() {
    const translate = useTranslate();
    const statusValues = translate.formatKeys(statusOptions, ['label']);
    const { data, mixinFuncs, queryFilter, loading, pagination, changePagination } = useListBase({
        apiConfig: apiConfig.jobPosition,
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
            title: translate.formatMessage(messageIntl.colName),
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: translate.formatMessage(messageIntl.colGroup),
            dataIndex: ['jobGroup', 'name'],
            key: 'jobGroup',
        },
        {
            title: translate.formatMessage(messageIntl.colCompany),
            dataIndex: ['company', 'name'],
            key: 'company',
        },
        mixinFuncs.renderStatusColumn({ width: '100px' }),
        mixinFuncs.renderActionColumn({ edit: true, delete: true }, { width: '120px', fixed: 'right' }),
    ];

    const searchFields = [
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
            // group choices follow the company that is currently applied to the list
            key: 'jobGroupId',
            placeholder: translate.formatMessage(messageIntl.searchGroup),
            type: FieldTypes.AUTOCOMPLETE,
            apiConfig: apiConfig.jobGroup.autocomplete,
            mappingOptions: (item) => ({ value: item.id, label: item.name }),
            searchParams: (text) => ({ keyword: text, companyId: queryFilter?.companyId }),
            submitOnChanged: true,
            useFetch: useFetch,
        },
        {
            key: 'keyword',
            placeholder: translate.formatMessage(messageIntl.searchName),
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

export default JobPositionListPage;
