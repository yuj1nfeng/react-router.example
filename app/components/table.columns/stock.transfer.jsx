
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '调拨单号', dataIndex: 'id', width: 200, ellipsis: true },
    { title: '调拨日期', dataIndex: 'date', width: 120 },
    { title: '调出仓库', dataIndex: 'outWarehouseId', width: 200, ellipsis: true, render: (value) => dic['warehouse'][value] ?? '' },
    { title: '调入仓库', dataIndex: 'inWarehouseId', width: 200, ellipsis: true, render: (value) => dic['warehouse'][value] ?? '' },
    { title: '物资名称', dataIndex: 'itemName', width: 200 },
    { title: '数量', dataIndex: 'quantity', width: 100 },
    { title: '单位', dataIndex: 'unit', width: 80, render: (value) => dic['unit'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 120 },
    { title: '状态', dataIndex: 'status', width: 100 },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '调拨原因', dataIndex: 'reason', hidden: true }
];
