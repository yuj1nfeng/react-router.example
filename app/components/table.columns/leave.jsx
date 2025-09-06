
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '请假申请单号', dataIndex: 'leaveRequestNo', width: 160 },
    { title: '申请人姓名', dataIndex: 'applicantName', width: 120 },
    { title: '所属部门', dataIndex: 'department', width: 120 },
    { title: '请假类型', dataIndex: 'leaveType', width: 120, render: (value) => dic['leave.type'][value?.trim()] ?? '' },
    { title: '请假开始日期', dataIndex: 'leaveStartDate', width: 120 },
    { title: '请假结束日期', dataIndex: 'leaveEndDate', width: 120 },
    { title: '请假总时长', dataIndex: 'totalLeaveDuration', width: 100, ellipsis: true },
    { title: '请假原因', dataIndex: 'leaveReason', width: 200, ellipsis: true },
    { title: '审批人姓名', dataIndex: 'approverName', width: 120 },
    { title: '审批状态', dataIndex: 'approvalStatus', width: 100 },
    { title: '审批意见', dataIndex: 'approvalOpinion', ellipsis: true },

    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '申请人编号', dataIndex: 'applicantId', hidden: true }
];
