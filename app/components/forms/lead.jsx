import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ margin: '24px auto' }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='线索名称' name='leadName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入线索名称' prefix={<icon.BookOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='线索来源' name='leadSource'>
                        <ui.Select options={g.options['lead.source']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='线索状态' name='leadStatus' initialValue='新线索'>
                        <ui.Select options={g.options['lead.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户姓名' name='potentialCustomerName'>
                        <ui.Input placeholder='请输入潜在客户姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户联系方式' name='potentialCustomerContact'>
                        <ui.Input placeholder='请输入潜在客户联系方式' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户所属公司' name='potentialCustomerCompany'>
                        <ui.Input placeholder='请输入潜在客户所属公司' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户行业' name='potentialCustomerIndustry'>
                        <ui.Input placeholder='请输入潜在客户行业' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户规模' name='potentialCustomerScale'>
                        <ui.Select options={g.options['customer.scale']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='线索 ID' name='leadId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户地址' name='potentialCustomerAddress'>
                        <ui.Input placeholder='请输入潜在客户地址' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='潜在客户邮箱' name='potentialCustomerEmail' rules={[{ type: 'email' }]}>
                        <ui.Input placeholder='请输入潜在客户邮箱' prefix={<icon.MailOutlined />} />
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
