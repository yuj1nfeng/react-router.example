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
                    <ui.Form.Item label='客户姓名' name='customerName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户姓名' />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='客户所属公司' name='customerCompany'>
                        <ui.Input placeholder='请输入客户所属公司' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='跟进时间' name='followUpTime' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择跟进时间' style={{ width: '100%' }} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='跟进方式' name='followUpMethod' rules={[{ required: true }]}>
                        <ui.Select options={g.options['followup.method']} />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='跟进人员' name='followUpPerson' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入跟进人员姓名' />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='销售阶段' name='salesStage' rules={[{ required: true }]}>
                        <ui.Select options={g.options['sales.stage']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='预计成交金额' name='expectedDealAmount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='预计成交时间' name='expectedDealTime'>
                        <ui.DatePicker placeholder='请选择预计成交时间' style={{ width: '100%' }} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='成交概率' name='dealProbability'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} max={100} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='跟进内容摘要' name='followUpSummary' rules={[{ required: true }]}>
                        <ui.Input.TextArea rows={2} placeholder='请输入跟进内容摘要' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户反馈' name='customerFeedback'>
                        <ui.Input.TextArea rows={2} placeholder='请输入客户反馈' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='下一步计划' name='nextPlan'>
                        <ui.Input.TextArea rows={2} placeholder='请输入下一步计划' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='附件' name='attachments'>
                        <ui.Upload>
                            <ui.Button>
                                <icon.UploadOutlined /> 上传附件
                            </ui.Button>
                        </ui.Upload>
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
