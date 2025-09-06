
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '凭证编号', dataIndex: 'voucherNumber', width: 120 },
    { title: '凭证日期', dataIndex: 'voucherDate', width: 120 },
    { title: '会计科目', dataIndex: 'accountSubject', width: 140, ellipsis: true },
    { title: '摘要', dataIndex: 'summary', width: 200, ellipsis: true },
    { title: '借方金额', dataIndex: 'debitAmount', width: 120 },
    { title: '贷方金额', dataIndex: 'creditAmount', width: 120 },
    { title: '对方科目', dataIndex: 'counterpartySubject', width: 200, ellipsis: true },
    { title: '业务单号', dataIndex: 'businessOrderNumber', width: 120 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '业务员', dataIndex: 'salesperson', width: 100 },
    { title: '项目', dataIndex: 'project', width: 120 },
    { title: '结算方式', dataIndex: 'settlementMethod', width: 120 },
    { title: '票据号', dataIndex: 'billNumber', width: 150 },

    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
