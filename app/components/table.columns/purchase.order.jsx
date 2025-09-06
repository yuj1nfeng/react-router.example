
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '订单编号', dataIndex: 'orderNumber', width: 150 },
    { title: '供应商名称', dataIndex: 'supplierName', width: 200 },
    { title: '订单日期', dataIndex: 'orderDate', width: 120 },
    { title: '交货日期', dataIndex: 'deliveryDate', width: 120 },
    { title: '订单状态', dataIndex: 'orderStatus', width: 100 },
    { title: '订单总价', dataIndex: 'orderTotalPrice', width: 100 },
    { title: '审批状态', dataIndex: 'approvalStatus', width: 100 },

    { title: '物品明细', dataIndex: 'itemDetails', hidden: true },
    { title: '运输方式', dataIndex: 'transportationMode', hidden: true },
    { title: '收货地址', dataIndex: 'shippingAddress', hidden: true },
    { title: '采购人', dataIndex: 'purchaser', hidden: true },
    { title: '采购人联系方式', dataIndex: 'purchaserContact', hidden: true },
    { title: '审批人', dataIndex: 'approver', hidden: true },
    { title: '审批意见', dataIndex: 'approvalRemark', width: 200, hidden: true },
    { title: '订单备注', dataIndex: 'orderRemarks', hidden: true }

];
