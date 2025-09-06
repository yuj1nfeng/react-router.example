
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '凭证编号', dataIndex: 'voucherCode', width: 130 },
    { title: '凭证日期', dataIndex: 'voucherDate', width: 100 },
    // { title: '凭证类型', dataIndex: 'voucherType', width: 100, render: (value) => dic['voucher.type'][value] ?? '' },
    { title: '摘要', dataIndex: 'summary', width: 160, ellipsis: true },
    { title: '借方金额', dataIndex: 'debitAmount', width: 100 },
    { title: '贷方金额', dataIndex: 'creditAmount', width: 100 },
    { title: '会计科目', dataIndex: 'accountSubject', width: 120, ellipsis: true },
    { title: '辅助核算项目', dataIndex: 'auxiliaryItem', width: 120, ellipsis: true },
    { title: '制单人', dataIndex: 'preparer', width: 100 },
    { title: '审核人', dataIndex: 'auditor', width: 100 },
    { title: '审核日期', dataIndex: 'auditDate', width: 100 },
    { title: '过账人', dataIndex: 'poster', width: 100 },
    { title: '过账日期', dataIndex: 'postDate', width: 100 },
    { title: '附件张数', dataIndex: 'attachmentCount', width: 80 },

    { title: '备注', dataIndex: 'remark', hidden: true },
    { title: '创建人', dataIndex: 'createBy', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新人', dataIndex: 'updateBy', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true }

];
