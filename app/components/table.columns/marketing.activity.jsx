
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '活动名称', dataIndex: 'activityName', width: 200 },
    { title: '活动类型', dataIndex: 'activityType', width: 150, render: (value) => dic['marketing.activity.type'][value] ?? '' },
    { title: '活动开始时间', dataIndex: 'activityStartTime', width: 150 },
    { title: '活动结束时间', dataIndex: 'activityEndTime', width: 150 },
    { title: '活动预算', dataIndex: 'activityBudget', width: 150 },
    { title: '实际花费', dataIndex: 'actualCost', width: 150 },
    { title: '活动状态', dataIndex: 'activityStatus', width: 100, render: (value) => dic['marketing.activity.status'][value] ?? '' },
    { title: '参与人数', dataIndex: 'participantCount', width: 100 },
    { title: '获取线索数量', dataIndex: 'leadCount' },

    { title: '活动负责人', dataIndex: 'activityResponsiblePerson', hidden: true },
    { title: '活动地点', dataIndex: 'activityLocation', hidden: true },
    { title: '活动目标客户群体', dataIndex: 'targetCustomerGroup', hidden: true },
    { title: '活动内容描述', dataIndex: 'activityContentDescription', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '活动 ID', dataIndex: 'activityId', hidden: true }
];
