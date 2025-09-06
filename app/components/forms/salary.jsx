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
                    <ui.Form.Item label='员工编号' name='employeeId' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入员工编号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='员工姓名' name='employeeName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入员工姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='所属部门' name='department' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入所属部门' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='职位' name='position' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入职位' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='基本工资' name='basicSalary' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入基本工资' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='绩效工资' name='performanceSalary' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入绩效工资' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='奖金' name='bonus'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入奖金' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='津贴补贴' name='allowance'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入津贴补贴' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='社保个人缴纳' name='socialInsurancePersonal'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入社保个人缴纳金额' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='公积金个人缴纳' name='housingFundPersonal'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入公积金个人缴纳金额' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='应发工资' name='grossSalary' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入应发工资' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='个税' name='incomeTax'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入个税' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='实发工资' name='netSalary' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入实发工资' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='考勤扣款' name='attendanceDeduction'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入考勤扣款' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='薪酬周期' name='salaryCycle' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入薪酬周期（如：2024-12）' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='发放日期' name='paymentDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择发放日期' format='YYYY-MM-DD' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批状态' name='approvalStatus' initialValue='未提交'>
                        <ui.Select options={g.options['approval.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批人' name='approver'>
                        <ui.Input placeholder='请输入审批人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='备注' name='remarks' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
