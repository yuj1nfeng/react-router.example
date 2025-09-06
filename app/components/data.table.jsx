import React from 'react';
import * as ui from 'antd';

const tableHeight = 'calc(100vh - 180px)';
const scrollHeight = 'calc(100vh - 290px)';
const emptyHeight = 'calc(100vh - 350px)';
const paginationSettings = {
    showSizeChanger: true,
    pageSizeOptions: ['50', '100', '200', '500'],
    showTotal: t => `共 ${t} 条`
};
/**
 * DataTable 表格组件
 * @param {Object} props
 * @param {Array} props.columns - 表格列配置
 * @param {Array} props.rowData - 表格数据源
 * @param {boolean} props.loading - 加载状态
 * @param {number} props.page - 当前页码
 * @param {number} props.pageSize - 每页条数
 * @param {number} props.total - 总数据量
 * @param {Function} props.onRefresh - 刷新数据回调函数
 * @param {Function} props.onChange - 分页/排序变化回调
 * @param {string} [props.rowKey='id'] - 行数据唯一键，默认为'id'
 * @param {Object} [props.props] - 其他透传给Table组件的属性
 */
export default function DataTable({
    columns,
    rowData,
    loading,
    page,
    pageSize,
    total,
    onRefresh,
    onChange,
    rowKey = 'id',
    ...props
}) {
    return (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', height: tableHeight }}>
            <ui.Table
                columns={columns}
                dataSource={rowData}
                rowKey={rowKey}
                scroll={{ y: scrollHeight, x: false }}
                loading={loading}
                pagination={{ current: page, pageSize, total, ...paginationSettings }}
                onChange={onChange}
                style={{ flex: 1, minHeight: 0, marginBottom: 24 }}
                rowClassName={(_, index) => (index % 2 === 1 ? 'strip-table-row-alt' : '')}
                size="small"
                bordered
                locale={{
                    emptyText: (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: emptyHeight,
                        }}>
                            <ui.Empty description="暂无数据" />
                            <ui.Button type="primary" style={{ marginTop: 16 }} onClick={onRefresh}>
                                刷新数据
                            </ui.Button>
                        </div>
                    )
                }}
                {...props}
            />
        </div>
    );
}
