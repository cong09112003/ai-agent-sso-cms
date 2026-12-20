import { DownloadOutlined } from '@ant-design/icons';
import { DATE_FORMAT_DISPLAY, DEFAULT_FORMAT, DEFAULT_TABLE_ITEM_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { FieldTypes } from '@constants/formConfig';
import useFetch from '@hooks/useFetch';
import useListBase from '@hooks/useListBase';
import useTranslate from '@hooks/useTranslate';
import { BaseTable, ListPage } from '@components/cms';
import OptionalPageWrapper from '@components/common/OptionalPageWrapper';
import { orderNumber } from '@utils';
import { applyCompanyListOverrides } from '@utils/companyContext';
import { Button } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React from 'react';
import { defineMessages, FormattedMessage, useIntl } from 'react-intl';
import { downloadSsoFile } from './DocumentFileField';

dayjs.extend(customParseFormat);

const messageIntl = defineMessages({
    objectName: 'Tài liệu dự án',
    searchProject: 'Dự án',
    searchName: 'Tên tài liệu',
});

function ProjectDocumentListPage({ companyId, companyName, savePath }) {
    const translate = useTranslate();
    const intl = useIntl();
    const { data, mixinFuncs, queryFilter, loading, pagination, changePagination } = useListBase({
        apiConfig: apiConfig.projectDocument,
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
            title: <FormattedMessage defaultMessage="Tên tài liệu" />,
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: <FormattedMessage defaultMessage="Dự án" />,
            dataIndex: ['project', 'name'],
            key: 'project',
        },
        {
            title: <FormattedMessage defaultMessage="Người tải lên" />,
            dataIndex: 'uploadAccount',
            key: 'uploadAccount',
            render: (account) => account?.fullName || account?.username,
        },
        {
            title: <FormattedMessage defaultMessage="Ngày tạo" />,
            dataIndex: 'createdDate',
            key: 'createdDate',
            width: 130,
            render: (createdDate) =>
                createdDate ? dayjs(createdDate, DEFAULT_FORMAT).format(DATE_FORMAT_DISPLAY) : null,
        },
        {
            title: <FormattedMessage defaultMessage="Tệp tài liệu" />,
            dataIndex: 'filePath',
            key: 'filePath',
            render: (filePath) =>
                filePath ? (
                    <Button type="link" icon={<DownloadOutlined />} onClick={() => downloadSsoFile(filePath, intl)}>
                        {filePath.split('/').pop()}
                    </Button>
                ) : null,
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
            key: 'name',
            placeholder: translate.formatMessage(messageIntl.searchName),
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

export default ProjectDocumentListPage;
