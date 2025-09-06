
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    // 采购申请相关字段
    { title: '申请单号', dataIndex: 'applicationNumber', width: 150 },
    { title: '申请人', dataIndex: 'applicant', width: 120 },
    { title: '申请部门', dataIndex: 'applicationDepartment', width: 150, ellipsis: true },
    { title: '申请日期', dataIndex: 'applicationDate', width: 120 },
    { title: '采购数量', dataIndex: 'quantity', width: 100 },
    { title: '预计单价', dataIndex: 'estimatedUnitPrice', width: 100 },
    { title: '预计总价', dataIndex: 'estimatedTotalPrice', width: 100 },
    { title: '需求日期', dataIndex: 'requirementDate', width: 120 },
    { title: '用途说明', dataIndex: 'usageDescription', hidden: true },
    { title: '审批状态', dataIndex: 'approvalStatus', width: 100 },
    { title: '审批人', dataIndex: 'approver', width: 120 },
    { title: '审批日期', dataIndex: 'approvalDate', width: 100 },
    { title: '采购物品名称', dataIndex: 'itemName', hidden: true },
    { title: '采购物品规格', dataIndex: 'itemSpecification', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    // 采购订单相关字段
    { title: '订单编号', dataIndex: 'orderNumber', hidden: true, group: '订单信息' },
    { title: '供应商名称', dataIndex: 'supplierName', hidden: true, group: '订单信息' },
    { title: '订单日期', dataIndex: 'orderDate', hidden: true, group: '订单信息' },
    { title: '交货日期', dataIndex: 'deliveryDate', hidden: true, group: '订单信息' },
    { title: '订单状态', dataIndex: 'orderStatus', hidden: true, group: '订单信息' },
    // 供应商管理相关字段
    { title: '供应商 ID', dataIndex: 'supplierId', hidden: true, group: '供应商信息' },
    { title: '供应商联系人', dataIndex: 'supplierContact', hidden: true, group: '供应商信息' },
    { title: '供应商联系电话', dataIndex: 'supplierPhone', hidden: true, group: '供应商信息' },
    { title: '供应商地址', dataIndex: 'supplierAddress', hidden: true, group: '供应商信息' },
    // 采购合同管理相关字段
    { title: '合同编号', dataIndex: 'contractNumber', hidden: true, group: '合同信息' },
    { title: '合同签订日期', dataIndex: 'contractSignDate', hidden: true, group: '合同信息' },
    { title: '合同有效期', dataIndex: 'contractValidity', hidden: true, group: '合同信息' },
    { title: '合同状态', dataIndex: 'contractStatus', hidden: true, group: '合同信息' },
    // 采购到货与验收管理相关字段
    { title: '到货单号', dataIndex: 'arrivalNumber', hidden: true, group: '到货信息' },
    { title: '到货日期', dataIndex: 'arrivalDate', hidden: true, group: '到货信息' },
    { title: '验收状态', dataIndex: 'acceptanceStatus', hidden: true, group: '到货信息' },
    { title: '验收人', dataIndex: 'acceptor', hidden: true, group: '到货信息' },
    { title: '验收日期', dataIndex: 'acceptanceDate', hidden: true, group: '到货信息' },
    // 采购付款管理相关字段
    { title: '付款单号', dataIndex: 'paymentNumber', hidden: true, group: '付款信息' },
    { title: '付款日期', dataIndex: 'paymentDate', hidden: true, group: '付款信息' },
    { title: '付款金额', dataIndex: 'paymentAmount', hidden: true, group: '付款信息' },
    { title: '付款方式', dataIndex: 'paymentMethod', hidden: true, group: '付款信息' }

];
