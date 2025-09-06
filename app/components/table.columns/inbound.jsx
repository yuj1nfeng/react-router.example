
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '入库单号', dataIndex: 'inboundNumber', width: 120 },
    { title: '产品编码', dataIndex: 'productCode', width: 120 },
    { title: '产品名称', dataIndex: 'productName', width: 200 },
    { title: '仓库名称', dataIndex: 'warehouseName', width: 200 },
    { title: '入库数量', dataIndex: 'inboundQuantity', width: 120 },
    { title: '入库日期', dataIndex: 'inboundDate', width: 120 },
    { title: '供应商名称', dataIndex: 'supplierName', width: 200 },
    { title: '入库类型', dataIndex: 'inboundType', width: 120, render: (value) => dic['inbound.type'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '入库 ID', dataIndex: 'inboundId', hidden: true },
    { title: '仓库 ID', dataIndex: 'warehouseId', hidden: true },
    { title: '产品 ID', dataIndex: 'productId', hidden: true },
    { title: '供应商 ID', dataIndex: 'supplierId', hidden: true }

];
