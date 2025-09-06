
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '发货单号', dataIndex: 'deliveryNumber', width: 120 },
    { title: '订单编号', dataIndex: 'orderNumber', width: 120 },
    { title: '产品名称', dataIndex: 'productName', width: 120, ellipsis: true },
    { title: '产品编码', dataIndex: 'productCode', width: 150 },
    { title: '发货数量', dataIndex: 'deliveryQuantity', width: 120 },
    { title: '发货日期', dataIndex: 'deliveryDate', width: 100 },
    { title: '物流公司', dataIndex: 'logisticsCompany', width: 150, ellipsis: true },
    { title: '物流单号', dataIndex: 'logisticsNumber', width: 140 },
    { title: '客户名称', dataIndex: 'customerName', width: 200, ellipsis: true },
    { title: '客户联系方式', dataIndex: 'customerContact', width: 150 },
    { title: '发货状态', dataIndex: 'deliveryStatus', width: 120, render: (value) => dic['delivery.status'][value] ?? '' },

    { title: '产品 ID', dataIndex: 'productId', hidden: true },
    { title: '客户 ID', dataIndex: 'customerId', hidden: true },
    { title: '收货地址', dataIndex: 'shipToAddress', hidden: true },
    { title: '发货明细 ID', dataIndex: 'deliveryDetailId', hidden: true },
    { title: '负责人', dataIndex: 'responsiblePerson', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
