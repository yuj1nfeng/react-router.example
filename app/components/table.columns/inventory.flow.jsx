
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '仓库', dataIndex: 'warehouseId', width: 140, ellipsis: true, render: (value) => dic['warehouse'][value] ?? '' },
    { title: '单据编号', dataIndex: 'code', width: 100, ellipsis: true },
    { title: '日期', dataIndex: 'date', width: 100 },
    { title: '时间', dataIndex: 'time', width: 100 },
    { title: '出入库类型', dataIndex: 'flowType', width: 100, render: (value) => dic['inventory.flow.type'][value] ?? '' },
    { title: '物品信息', dataIndex: 'itemName', width: 150, ellipsis: true },
    { title: '单位', dataIndex: 'unit', width: 80, render: (value) => dic['unit'][value] ?? '' },
    { title: '数量', dataIndex: 'quantity', width: 80 },
    { title: '单价', dataIndex: 'price', width: 100 },
    { title: '金额', dataIndex: 'amount', width: 150, render: (value, record) => (record.quantity * record.price).toFixed(2) },


    { title: '相关人员', dataIndex: 'relatedPerson', width: 150, hidden: true },
    { title: '相关部门', dataIndex: 'department', width: 150, hidden: true },
    { title: '经手人', dataIndex: 'handler', width: 150, hidden: true },
    { title: '备注', dataIndex: 'remark', width: 200, hidden: true }
];
