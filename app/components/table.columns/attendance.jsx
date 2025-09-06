
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '员工姓名', dataIndex: 'employeeName', width: 120 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '考勤日期', dataIndex: 'attendanceDate', width: 120 },
    { title: '上班时间', dataIndex: 'workStartTime', width: 100 },
    { title: '下班时间', dataIndex: 'workEndTime', width: 100 },
    { title: '出勤状态', dataIndex: 'attendanceStatus', width: 100, render: (value) => dic['attendance.status'][value] ?? '' },
    { title: '迟到时间', dataIndex: 'lateTime', width: 80 },
    { title: '早退时间', dataIndex: 'earlyLeaveTime', width: 80 },
    { title: '加班时间', dataIndex: 'overtimeHours', width: 100 },
    { title: '请假类型', dataIndex: 'leaveType', width: 120 },
    { title: '请假时长', dataIndex: 'leaveDuration', width: 100 },
    { title: '审批状态', dataIndex: 'approvalStatus', width: 100, render: (value) => dic['approval.status'][value] ?? '' },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '员工编号', dataIndex: 'employeeId', hidden: true }
];
