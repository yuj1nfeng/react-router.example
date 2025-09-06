
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '客户姓名', dataIndex: 'customerName', width: 160 },
    { title: '客户所属公司', dataIndex: 'customerCompany', width: 200, ellipsis: true },
    { title: '跟进时间', dataIndex: 'followUpTime', width: 180 },
    { title: '跟进方式', dataIndex: 'followUpMethod', width: 120, render: (value) => dic['followup.method'][value] ?? '' },
    { title: '跟进人员', dataIndex: 'followUpPerson', width: 120 },
    { title: '销售阶段', dataIndex: 'salesStage', width: 120, render: (value) => dic['sales.stage'][value] ?? '' },
    { title: '预计成交金额', dataIndex: 'expectedDealAmount', width: 120 },
    { title: '预计成交时间', dataIndex: 'expectedDealTime', width: 180 },
    { title: '成交概率', dataIndex: 'dealProbability' },

    { title: '客户 ID', dataIndex: 'customerId', hidden: true },
    { title: '跟进内容摘要', dataIndex: 'followUpSummary', width: 200, hidden: true },
    { title: '客户反馈', dataIndex: 'customerFeedback', width: 200, hidden: true },
    { title: '下一步计划', dataIndex: 'nextPlan', hidden: true },
    { title: '附件', dataIndex: 'attachments', hidden: true },
    { title: '客户联系方式', dataIndex: 'customerContact', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }
];
