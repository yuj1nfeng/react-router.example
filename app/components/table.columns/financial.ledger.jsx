
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '凭证编号', dataIndex: 'voucherNumber', width: 120 },
    { title: '凭证日期', dataIndex: 'voucherDate', width: 100 },
    { title: '会计期间', dataIndex: 'accountingPeriod', width: 100 },
    { title: '摘要', dataIndex: 'summary', width: 200, ellipsis: true },
    { title: '会计科目', dataIndex: 'accountSubject', width: 160, ellipsis: true },
    { title: '借方金额', dataIndex: 'debitAmount', width: 120 },
    { title: '贷方金额', dataIndex: 'creditAmount', width: 120 },
    { title: '余额', dataIndex: 'balance', width: 120 },
    { title: '业务类型', dataIndex: 'businessType', width: 120, render: (value) => dic['business.type'][value] ?? '' },
    { title: '制单人', dataIndex: 'preparer', width: 100 },
    { title: '审核人', dataIndex: 'approver', width: 100 },
    { title: '记账人', dataIndex: 'bookkeeper', width: 100 },
    { title: '附件张数', dataIndex: 'attachmentCount', width: 80 },

    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }
];
