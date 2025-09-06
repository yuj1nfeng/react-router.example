
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '团队名称', dataIndex: 'teamName', width: 200 },
    { title: '团队负责人', dataIndex: 'teamLeader', width: 150 },
    { title: '团队成员数量', dataIndex: 'teamMemberCount', width: 120 },
    { title: '团队联系电话', dataIndex: 'teamContactPhone', width: 150 },
    { title: '团队邮箱', dataIndex: 'teamEmail', width: 200 },
    //   { title: '团队所在区域', dataIndex: 'teamRegion', width: 150, render: (value) => dic['sales.region'][value] ?? '' },
    //   { title: '团队状态', dataIndex: 'teamStatus', width: 100, render: (value) => dic['sales.team.status'][value] ?? '' },
    { title: '团队业绩目标', dataIndex: 'teamPerformanceTarget', width: 150 },
    { title: '已完成业绩', dataIndex: 'completedPerformance', width: 150 },
    { title: '团队创建时间', dataIndex: 'teamCreateTime', width: 150, hidden: true },
    { title: '团队更新时间', dataIndex: 'teamUpdateTime', width: 150, hidden: true },
    { title: '团队介绍', dataIndex: 'teamIntroduction', width: 300, ellipsis: true, hidden: true },
    { title: '团队成员列表', dataIndex: 'teamMemberList', width: 200, hidden: true },
    { title: '团队 ID', dataIndex: 'teamId', hidden: true }
];
