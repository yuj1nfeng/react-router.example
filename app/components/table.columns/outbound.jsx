
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '出库单号', dataIndex: 'outboundNumber', width: 120 },
    { title: '订单编号', dataIndex: 'orderNumber', width: 120 },
    { title: '产品编码', dataIndex: 'productCode', width: 120 },
    { title: '产品名称', dataIndex: 'productName', width: 120 },
    { title: '仓库名称', dataIndex: 'warehouseName', width: 200 },
    { title: '出库数量', dataIndex: 'outboundQuantity', width: 90 },
    { title: '出库日期', dataIndex: 'outboundDate', width: 120 },
    { title: '客户名称', dataIndex: 'customerName', width: 200 },
    { title: '出库类型', dataIndex: 'outboundType', width: 120, render: (value) => dic['outbound.type'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '出库 ID', dataIndex: 'outboundId', hidden: true },
    { title: '产品 ID', dataIndex: 'productId', hidden: true },
    { title: '仓库 ID', dataIndex: 'warehouseId', hidden: true },
    { title: '客户 ID', dataIndex: 'customerId', hidden: true },
    { title: '客户联系方式', dataIndex: 'customerContact', hidden: true }
];
