import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import 'antd/dist/reset.css';
import '#app/styles/main.css';
import g from '#app/config/global';
import service from '#app/service';
import { buildMongoFilter } from '#app/utils/filter';
import DataEdit from '#app/components/data.edit';
import DeleteConfirm from '#app/components/data.delete';
import DataImport from '#app/components/data.import';
import DataExport from '#app/components/data.export';
import DataView from '#app/components/data.view';
import DataTable from '#app/components/data.table';
import columns from '#app/components/table.columns/warehouse';
import Form from '#app/components/forms/warehouse';
import StockIn from '#app/actions/stock.in';
import StockOut from '#app/actions/stock.out';
import StockTransfer from '#app/actions/stock.transfer';

const apiPath = 'warehouse';
const title = '仓库';
const formWidth = 800;
const dateFields = ['followUpTime', 'expectedDealTime'];

// 表格列定义
const tableColumns = ({ onFinish }) => [
    {
        title: '操作',
        key: 'action1',
        width: 100,
        render: (_, record) => (
            <ui.Space.Compact size='small'>
                <StockIn id={record.id} buttonText='入库' buttonProps={{ type: "primary", }} onFinish={onFinish} />
                <StockOut id={record.id} buttonText='出库' buttonProps={{ type: "primary", }} onFinish={onFinish} />

            </ui.Space.Compact>
        )
    },
    ...columns,
    {
        title: '操作',
        key: 'action',
        render: (_, record) => (
            <ui.Space.Compact size='small'>
                <DataView apiPath={apiPath} id={record.id} buttonText='查看' buttonProps={{ color: "primary", variant: "link" }} title={`${title}信息`} fields={columns} />
                <DataEdit apiPath={apiPath} id={record.id} isEdit title={`编辑${title}`} buttonText='编辑' buttonProps={{ color: "primary", variant: "link" }} formComponent={Form} onFinish={onFinish} width={formWidth} dateFields={dateFields} />
                <DeleteConfirm apiPath={apiPath} id={record.id} onFinish={onFinish} buttonProps={{ color: "pink", variant: "link" }} />
            </ui.Space.Compact>
        )
    }
];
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
        const filter = buildMongoFilter(queryForm.getFieldsValue());
        try {
            const data = await service.getPageData(apiPath, {
                filter: filter,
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
        console.log('onclickQuery');
        const filter = buildMongoFilter(queryForm.getFieldsValue());
        console.log('filter', filter);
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
    const refreshData = React.useCallback(
        lodash.debounce((searchTerm) => {
            const filter = buildMongoFilter(queryForm.getFieldsValue());
            fetchData({ filter, page, pageSize });
        }, 500),
        []
    );

    // 初始化加载
    React.useEffect(() => {
        fetchData({ page, pageSize });
    }, []);

    // 操作按钮组
    const toolbar = (
        <ui.Space.Compact>
            <DataEdit apiPath={apiPath} title={`添加${title}`} buttonText={`添加${title}`} buttonProps={{ type: 'primary' }} formComponent={Form} onFinish={refreshData} width={formWidth} />
            <StockTransfer buttonText='库存调拨' buttonProps={{ type: "primary", }} />
        </ui.Space.Compact>
    );

    return (
        <div style={{ width: '100%', height: '100%', padding: '12px' }}>
            {/* 查询表单和操作按钮 */}
            <div style={{ display: 'flex', marginBottom: 16, justifyContent: 'space-between' }}>
                {/* 操作按钮组 */}
                <div>{toolbar}</div>

                {/* 查询表单 */}
                <ui.Form form={queryForm} layout='inline' onValuesChange={refreshData}>
                    <ui.Form.Item name='warehouseName' label='仓库名称'>
                        <ui.Input allowClear placeholder='请输入仓库名称' />
                    </ui.Form.Item>
                    <ui.Form.Item name='warehouseType' label='仓库类型'>
                        <ui.Select style={{ width: '180px' }} options={g.options['warehouse.type']} allowClear placeholder='请选择仓库类型' />
                    </ui.Form.Item>
                    <ui.Form.Item name='warehouseStatus' label='仓库状态'>
                        <ui.Select style={{ width: '180px' }} options={g.options['warehouse.status']} allowClear placeholder='请选择仓库状态' />
                    </ui.Form.Item>

                    <ui.Form.Item>
                        <ui.Button autoInsertSpace={false} type='primary' color='cyan' onClick={handleQuery} style={{ marginRight: 8 }} variant='solid'>
                            查询
                        </ui.Button>
                        <ui.Button autoInsertSpace={false} onClick={handleResetQuery}>
                            重置
                        </ui.Button>
                    </ui.Form.Item>
                </ui.Form>
            </div>

            {/* 数据表格 */}
            <DataTable columns={tableColumns({ onFinish: refreshData })} rowData={rowData} loading={loading} page={page} pageSize={pageSize} total={total} onRefresh={refreshData} onChange={handleTableChange} />
        </div>
    );
}
