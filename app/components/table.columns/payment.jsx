
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '付款单号', dataIndex: 'code', width: 130 },
    { title: '供应商名称', dataIndex: 'supplierName', width: 200, ellipsis: true },
    { title: '付款金额', dataIndex: 'amount', width: 100 },
    { title: '付款方式', dataIndex: 'paymentMethod', width: 100, render: (value) => dic['payment.method'][value] ?? '' },
    { title: '币种', dataIndex: 'currency', width: 80 },
    { title: '付款状态', dataIndex: 'status', width: 100, render: (value) => dic['payment.status'][value] ?? '' },
    { title: '付款日期', dataIndex: 'paymentDate', width: 100 },

    { title: '汇率', dataIndex: 'exchangeRate', hidden: true },
    { title: '到期日', dataIndex: 'dueDate', hidden: true },
    { title: '开户银行名称', dataIndex: 'bankName', hidden: true },
    { title: '银行账号', dataIndex: 'bankAccount', hidden: true },
    { title: '开户行', dataIndex: 'bankBranch', hidden: true },
    { title: '国际汇款代码', dataIndex: 'swiftCode', hidden: true },
    { title: '业务类型', dataIndex: 'businessType', hidden: true, render: (value) => dic['business.type'][value] ?? '' },
    { title: '结算方式', dataIndex: 'settlementType', hidden: true, render: (value) => dic['settlement.type'][value] ?? '' },
    { title: '审批人', dataIndex: 'approver', hidden: true },
    { title: '关联单号', dataIndex: 'relationCode', hidden: true },
    { title: '关联金额', dataIndex: 'relationAmount', hidden: true },
    { title: '差额', dataIndex: 'difference', hidden: true },
    { title: '备注', dataIndex: 'remark', hidden: true },
    { title: '审批意见', dataIndex: 'approveRemark', hidden: true },
    { title: '发票类型', dataIndex: 'invoiceInfo.type', hidden: true, render: (value) => dic['invoice.type'][value] ?? '' },
    { title: '发票代码', dataIndex: 'invoiceInfo.code', hidden: true },
    { title: '发票金额', dataIndex: 'invoiceInfo.amount', hidden: true },
    { title: '税率', dataIndex: 'invoiceInfo.taxRate', hidden: true },
    { title: '税额', dataIndex: 'invoiceInfo.taxAmount', hidden: true },
    { title: '供应商ID', dataIndex: 'supplierId', hidden: true },
    { title: '创建人', dataIndex: 'createBy', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新人', dataIndex: 'updateBy', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true }

];
