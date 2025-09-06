import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' loading={loading} labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ margin: '24px 12px' }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='自动化流程名称' name='automationProcessName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入自动化流程名称' prefix={<icon.BookOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='流程触发条件' name='triggerCondition'>
                        <ui.Input placeholder='请输入流程触发条件' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='目标客户群体' name='targetCustomerGroup'>
                        <ui.Input placeholder='请输入目标客户群体' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='执行动作' name='actionToExecute'>
                        <ui.Input placeholder='请输入执行动作' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='营销渠道' name='marketingChannel'>
                        <ui.Select options={g.options['marketing.channel']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='流程状态' name='processStatus' initialValue='notStarted'>
                        <ui.Select options={g.options['automation.process.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='预计开始时间' name='expectedStartTime'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='预计结束时间' name='expectedEndTime'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='流程 ID' name='processId'>
                        <ui.Input placeholder='系统自动生成' disabled />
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
