
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '员工姓名', dataIndex: 'employeeName', width: 120 },
    { title: '员工编号', dataIndex: 'employeeId', width: 100 },
    { title: '性别', dataIndex: 'gender', width: 60 },
    { title: '部门', dataIndex: 'department', width: 180, ellipsis: true },
    { title: '职位', dataIndex: 'position', width: 180, ellipsis: true },
    { title: '入职日期', dataIndex: 'entryDate', width: 120 },
    { title: '联系电话', dataIndex: 'phoneNumber', width: 150 },
    { title: '邮箱', dataIndex: 'email', width: 200 },

    { title: '身份证号', dataIndex: 'idNumber', hidden: true },
    { title: '家庭住址', dataIndex: 'address', hidden: true },
    { title: '紧急联系人', dataIndex: 'emergencyContact', hidden: true },
    { title: '紧急联系人电话', dataIndex: 'emergencyContactPhone', hidden: true },
    { title: '薪资', dataIndex: 'salary', hidden: true },
    { title: '考勤状态', dataIndex: 'attendanceStatus', hidden: true, render: (value) => dic['attendance.status'][value] ?? '' },
    { title: '请假天数', dataIndex: 'leaveDays', hidden: true },
    { title: '培训记录', dataIndex: 'trainingRecords', hidden: true },
    { title: '绩效考核', dataIndex: 'performanceAppraisal', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true }
];
