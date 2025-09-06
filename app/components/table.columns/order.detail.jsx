
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '订单详情 ID', dataIndex: 'orderDetailId', width: 150, hidden: true },
    { title: '订单编号', dataIndex: 'orderNumber', width: 180 },
    { title: '产品 ID', dataIndex: 'productId', width: 150, hidden: true },
    { title: '产品名称', dataIndex: 'productName', width: 200 },
    { title: '产品编码', dataIndex: 'productCode', width: 150 },
    { title: '产品单价', dataIndex: 'productUnitPrice', width: 150 },
    { title: '产品数量', dataIndex: 'productQuantity', width: 120 },
    { title: '产品总金额', dataIndex: 'productTotalAmount' },

    { title: '客户 ID', dataIndex: 'customerId', hidden: true },
    { title: '客户名称', dataIndex: 'customerName', hidden: true },
    { title: '客户联系方式', dataIndex: 'customerContact', hidden: true },
    { title: '订单日期', dataIndex: 'orderDate', hidden: true },
    { title: '交货日期', dataIndex: 'deliveryDate', hidden: true },
    { title: '订单状态', dataIndex: 'orderStatus', hidden: true },
    { title: '付款方式', dataIndex: 'paymentMethod', hidden: true },
    { title: '负责人', dataIndex: 'responsiblePerson', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
