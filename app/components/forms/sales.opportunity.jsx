import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';
import dayjs from 'dayjs';

const { Option } = ui.Select;
const { customerOptions } = global;

export default ({ form, initialValues = {}, onFinish, loading = false, submitText = '提交', ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ width: '100%', maxWidth: '100%', margin: '40px auto' }} onFinish={onFinish} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售机会 ID' name='opportunityId' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入销售机会 ID' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户名称' name='customerName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户联系方式' name='customerContact' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户联系方式' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户所属公司' name='customerCompany'>
                        <ui.Input placeholder='请输入客户所属公司' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户行业' name='customerIndustry'>
                        <ui.Input placeholder='请输入客户行业' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户规模' name='customerScale'>
                        <ui.Select options={g.options['customer.scale']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售机会来源' name='opportunitySource'>
                        <ui.Select options={g.options['sales.opportunity.source']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='预计成交金额' name='expectedAmount' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='成交概率' name='probability' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} max={100} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售阶段' name='salesStage' rules={[{ required: true }]}>
                        <ui.Select options={g.options['sales.stage']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='预计成交时间' name='expectedCloseTime'>
                        <ui.DatePicker placeholder='请选择预计成交时间' style={{ width: '100%' }} />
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
