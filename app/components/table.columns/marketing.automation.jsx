
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '自动化流程名称', dataIndex: 'automationProcessName', width: 180, ellipsis: true },
    { title: '流程触发条件', dataIndex: 'triggerCondition', width: 180, ellipsis: true },
    { title: '目标客户群体', dataIndex: 'targetCustomerGroup', width: 180, ellipsis: true },
    { title: '执行动作', dataIndex: 'actionToExecute', width: 180, ellipsis: true },
    { title: '营销渠道', dataIndex: 'marketingChannel', width: 150, ellipsis: true },
    { title: '流程状态', dataIndex: 'processStatus', width: 80, render: (value) => dic['process.status'][value] ?? '' },
    { title: '预计开始时间', dataIndex: 'expectedStartTime', width: 180 },
    { title: '预计结束时间', dataIndex: 'expectedEndTime', width: 180 },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '实际开始时间', dataIndex: 'actualStartTime', hidden: true },
    { title: '实际结束时间', dataIndex: 'actualEndTime', hidden: true },
    { title: '流程 ID', dataIndex: 'processId', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }
];
