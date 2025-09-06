import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import 'antd/dist/reset.css';
import '#app/styles/main.css';
import global from '#app/config/global';
import service from '#app/service';
import DataEdit from '#app/components/data.edit';
import DeleteConfirm from '#app/components/data.delete';
import DataImport from '#app/components/data.import';
import DataExport from '#app/components/data.export';
import DataView from '#app/components/data.view';
import Form from '#app/components/forms/leave';
import columns from '#app/components/table.columns/leave';
const apiPath = 'leave';
const title = '请假';
const formWidth = 1000;
const dateFields = ['leaveStartDate', 'leaveEndDate', 'createTime', 'updateTime'];

function tableColumns({ onFinish }) {
    return [
        ...columns,
        {
            title: '操作',
            key: 'action',
            fixed: 'right',
            render: (_, record) => (
                <ui.Space size='small'>
                    <DataView apiPath={apiPath} id={record.id} buttonText='查看' buttonProps={{ type: 'text' }} title={`${title}信息`} fields={columns} />
                    <DataEdit apiPath={apiPath} id={record.id} isEdit title={`编辑${title}`} buttonText='编辑' buttonProps={{ type: 'text' }} formComponent={Form} onFinish={onFinish} width={formWidth} dateFields={dateFields} />
                    <DeleteConfirm apiPath={apiPath} id={record.id} onFinish={onFinish} />
                </ui.Space>
            )
        }
    ];
}

export default function () {
    const [queryForm] = ui.Form.useForm();
    const [rowData, setRowData] = React.useState([]);
    const [total, setTotal] = React.useState(0);
    const [loading, setLoading] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(100);

    // 查询分页数据
    const fetchData = async (params = {}) => {
        setLoading(true);
        try {
            const data = await service.getPageData(apiPath, {
                filter: params.filter || {},
                skip: ((params.page || page) - 1) * (params.pageSize || pageSize),
                limit: params.pageSize || pageSize
            });
            setRowData(data.data.rows || []);
            setTotal(data.data.count || 0);
        } catch (e) {
            setRowData([]);
            setTotal(0);
        }
        setLoading(false);
    };

    // 查询功能
    const handleQuery = async () => {
        const values = queryForm.getFieldsValue();
        const filter = {};
        if (values.name) filter.name = { $regex: values.name };
        if (values.phone) filter.phone = { $regex: values.phone };
        if (values.email) filter.email = { $regex: values.email };
        setPage(1);
        await fetchData({ filter, page: 1, pageSize });
    };

    // 重置查询
    const handleResetQuery = () => {
        queryForm.resetFields();
        setPage(1);
        fetchData({ filter: {}, page: 1, pageSize });
    };

    // 分页变化
    const handleTableChange = (pagination) => {
        setPage(pagination.current);
        setPageSize(pagination.pageSize);
        const values = queryForm.getFieldsValue();
        const filter = {};
        if (values.name) filter.name = { $regex: values.name };
        if (values.phone) filter.phone = { $regex: values.phone };
        if (values.email) filter.email = { $regex: values.email };
        fetchData({ filter, page: pagination.current, pageSize: pagination.pageSize });
    };

    // 刷新页面数据
    const refreshData = async () => {
        const values = queryForm.getFieldsValue();
        const filter = {};
        if (values.name) filter.name = { $regex: values.name };
        if (values.phone) filter.phone = { $regex: values.phone };
        if (values.email) filter.email = { $regex: values.email };
        await fetchData({ filter, page, pageSize });
    };

    // 初始化加载
    React.useEffect(() => {
        fetchData({ page, pageSize });
    }, []);

    return (
        <div style={{ width: '100%', height: '100%', padding: '12px' }}>
            {/* 查询表单和操作按钮 */}
            <div style={{ display: 'flex', marginBottom: 16, justifyContent: 'space-between' }}>
                {/* 操作按钮组 */}
                <div>
                    <DataEdit apiPath={apiPath} title={`添加${title}`} buttonText={`添加${title}`} buttonProps={{ type: 'primary' }} formComponent={Form} onFinish={refreshData} width={formWidth} />
                    <DataImport apiPath={apiPath} onFinish={refreshData} buttonProps={{ style: { marginLeft: 8, marginRight: 8 } }} />
                    <DataExport apiPath={apiPath} columns={columns} queryForm={queryForm} pageData={rowData} />
                </div>

                {/* 查询表单 */}
                <ui.Form form={queryForm} layout='inline'>
                    <ui.Form.Item name='name' label='姓名'>
                        <ui.Input placeholder='姓名' allowClear />
                    </ui.Form.Item>
                    <ui.Form.Item name='phone' label='电话'>
                        <ui.Input placeholder='电话' allowClear />
                    </ui.Form.Item>
                    <ui.Form.Item name='email' label='邮箱'>
                        <ui.Input placeholder='邮箱' allowClear />
                    </ui.Form.Item>
                    <ui.Form.Item>
                        <ui.Button type='primary' onClick={handleQuery} style={{ marginRight: 8 }}>
                            查询
                        </ui.Button>
                        <ui.Button onClick={handleResetQuery}>重置</ui.Button>
                    </ui.Form.Item>
                </ui.Form>
            </div>

            {/* 表格 */}
            <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 180px)' }}>
                <ui.Table
                    columns={tableColumns({ onFinish: refreshData })}
                    dataSource={rowData}
                    rowKey='id'
                    scroll={{ y: 'calc(100vh - 290px)', x: false }}
                    loading={loading}
                    pagination={{ current: page, pageSize: pageSize, total: total, ...global.paginationSettings }}
                    onChange={handleTableChange}
                    style={{ flex: 1, minHeight: 0, marginBottom: 24 }}
                    rowClassName={(_, index) => (index % 2 === 1 ? 'strip-table-row-alt' : '')}
                    size='small' // 紧凑表格
                    locale={{
                        emptyText: (
                            <div
                                style={{
                                    padding: '120px 0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    height: 'calc(100vh - 350px)'
                                }}>
                                <ui.Empty description='暂无数据' />
                                <ui.Button type='primary' style={{ marginTop: 16 }} onClick={refreshData}>
                                    刷新数据
                                </ui.Button>
                            </div>
                        )
                    }}
                />
            </div>
        </div>
    );
}
