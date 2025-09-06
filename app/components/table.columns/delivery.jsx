
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '发货单号', dataIndex: 'deliveryNumber', width: 120 },
    { title: '订单编号', dataIndex: 'orderNumber', width: 120 },
    { title: '物流公司', dataIndex: 'logisticsCompany', width: 120 },
    { title: '物流单号', dataIndex: 'logisticsNumber', width: 180 },
    { title: '客户名称', dataIndex: 'customerName', width: 200 },
    { title: '客户联系方式', dataIndex: 'customerContact', width: 150 },
    { title: '发货日期', dataIndex: 'deliveryDate', width: 150 },
    { title: '预计送达日期', dataIndex: 'expectedArrivalDate', width: 150 },
    { title: '发货状态', dataIndex: 'deliveryStatus', render: (value) => dic['delivery.status'][value] ?? '' },
    { title: '实际送达日期', dataIndex: 'actualArrivalDate', hidden: true },
    { title: '发货地址', dataIndex: 'shipFromAddress', hidden: true },
    { title: '收货地址', dataIndex: 'shipToAddress', hidden: true },
    { title: '发货负责人', dataIndex: 'deliveryResponsiblePerson', hidden: true },
    { title: '发货备注', dataIndex: 'deliveryRemarks', hidden: true },
    { title: '发货 ID', dataIndex: 'deliveryId', hidden: true }
];
