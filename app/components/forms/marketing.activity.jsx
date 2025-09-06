import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import global from '#app/config/global';
import dayjs from 'dayjs';
import g from '#app/config/global';

export default ({ form, initialValues = {}, onFinish, loading = false, submitText = '提交', ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ width: '100%', maxWidth: '100%', margin: '40px auto' }} onFinish={onFinish} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动名称' name='activityName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入活动名称' prefix={<icon.BookOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动类型' name='activityType'>
                        <ui.Select options={g.options['marketing.activity.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动开始时间' name='activityStartTime'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动结束时间' name='activityEndTime'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动预算' name='activityBudget'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='实际花费' name='actualCost'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动负责人' name='activityResponsiblePerson'>
                        <ui.Input placeholder='请输入活动负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动地点' name='activityLocation'>
                        <ui.Input placeholder='请输入活动地点' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动目标客户群体' name='targetCustomerGroup'>
                        <ui.Input placeholder='请输入活动目标客户群体' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动内容描述' name='activityContentDescription'>
                        <ui.Input.TextArea rows={4} placeholder='请输入活动内容描述' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动状态' name='activityStatus' initialValue='planning'>
                        <ui.Select options={g.options['marketing.activity.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='参与人数' name='participantCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='获取线索数量' name='leadCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='备注' name='remarks' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='活动 ID' name='activityId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
