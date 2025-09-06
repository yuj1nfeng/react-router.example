
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '员工编号', dataIndex: 'employeeId', width: 120 },
    { title: '员工姓名', dataIndex: 'employeeName', width: 120 },
    { title: '所属部门', dataIndex: 'department', width: 200 },
    { title: '职位', dataIndex: 'position', width: 200 },
    { title: '薪酬周期', dataIndex: 'salaryCycle', width: 180, ellipsis: true },
    { title: '发放日期', dataIndex: 'paymentDate', width: 120, ellipsis: true },
    { title: '审批状态', dataIndex: 'approvalStatus', width: 100, ellipsis: true },
    { title: '审批人', dataIndex: 'approver', ellipsis: true },

    { title: '基本工资', dataIndex: 'basicSalary', hidden: true },
    { title: '绩效工资', dataIndex: 'performanceSalary', hidden: true },
    { title: '奖金', dataIndex: 'bonus', hidden: true },
    { title: '津贴补贴', dataIndex: 'allowance', hidden: true },
    { title: '社保个人缴纳', dataIndex: 'socialInsurancePersonal', hidden: true },
    { title: '公积金个人缴纳', dataIndex: 'housingFundPersonal', hidden: true },
    { title: '应发工资', dataIndex: 'grossSalary', hidden: true },
    { title: '个税', dataIndex: 'incomeTax', hidden: true },
    { title: '实发工资', dataIndex: 'netSalary', hidden: true },
    { title: '考勤扣款', dataIndex: 'attendanceDeduction', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }
];
