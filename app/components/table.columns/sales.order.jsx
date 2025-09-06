
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '订单编号', dataIndex: 'orderNumber', width: 180 },
    { title: '订单日期', dataIndex: 'orderDate', width: 150 },
    { title: '客户名称', dataIndex: 'customerName', width: 200 },
    { title: '订单状态', dataIndex: 'orderStatus', width: 120, render: (value) => dic['order.status'][value] ?? '' },
    { title: '订单金额', dataIndex: 'orderAmount', width: 150 },
    { title: '产品数量', dataIndex: 'productQuantity', width: 120 },
    { title: '付款方式', dataIndex: 'paymentMethod', width: 150, render: (value) => dic['payment.method'][value] ?? '' },
    { title: '交货日期', dataIndex: 'deliveryDate', width: 120 },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 120 },
    { title: '订单来源', dataIndex: 'orderSource' },

    { title: '客户联系方式', dataIndex: 'customerContact', hidden: true },
    { title: '产品名称', dataIndex: 'productName', hidden: true },
    { title: '订单 ID', dataIndex: 'orderId', hidden: true },
    { title: '客户地址', dataIndex: 'customerAddress', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
