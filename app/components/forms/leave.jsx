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
                    <ui.Form.Item label='申请人姓名' name='applicantName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入申请人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='申请人编号' name='applicantId' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入申请人编号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='所属部门' name='department' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入所属部门' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假类型' name='leaveType' rules={[{ required: true }]}>
                        <ui.Select options={g.options['leave.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假开始日期' name='leaveStartDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择请假开始日期' format='yyyy-MM-dd' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假结束日期' name='leaveEndDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择请假结束日期' format='yyyy-MM-dd' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='请假总时长' name='totalLeaveDuration' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} step={0.1} placeholder='请输入请假总时长' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='请假原因' name='leaveReason' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入请假原因' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批人姓名' name='approverName'>
                        <ui.Input placeholder='请输入审批人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批状态' name='approvalStatus' initialValue='未提交'>
                        <ui.Select options={g.options['leave.approval.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='审批意见' name='approvalOpinion' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={3} placeholder='请输入审批意见' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
