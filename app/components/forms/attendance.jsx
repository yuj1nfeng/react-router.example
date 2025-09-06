import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='员工姓名' name='employeeName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入员工姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='员工编号' name='employeeId'>
                        <ui.Input placeholder='请输入员工编号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='部门' name='department'>
                        <ui.Input placeholder='请输入部门名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='考勤日期' name='attendanceDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择考勤日期' format='yyyy-MM-dd' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='上班时间' name='workStartTime'>
                        <ui.TimePicker placeholder='请选择上班时间' format='HH:mm:ss' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='下班时间' name='workEndTime'>
                        <ui.TimePicker placeholder='请选择下班时间' format='HH:mm:ss' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='出勤状态' name='attendanceStatus' initialValue='present'>
                        <ui.Select options={g.options['attendance.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='迟到时间（小时）' name='lateTime'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} step={0.01} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='早退时间（小时）' name='earlyLeaveTime'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} step={0.01} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='加班时间（小时）' name='overtimeHours'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} step={0.01} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假类型' name='leaveType' initialValue='personalLeave'>
                        <ui.Select options={g.options['attendance.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假时长（天）' name='leaveDuration'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} step={0.01} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批状态' name='approvalStatus' initialValue='notSubmitted'>
                        <ui.Select options={g.options['approval.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='备注' name='remark' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
