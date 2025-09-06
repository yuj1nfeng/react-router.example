import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import g from '#app/config/global';

import * as icon from '@ant-design/icons';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ margin: '24px auto' }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='报表名称' name='reportName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入报表名称' prefix={<icon.FileOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='报表类型' name='reportType'>
                        <ui.Select options={g.options['sales.report.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售总额' name='totalSalesAmount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售数量' name='totalSalesQuantity'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='平均单价' name='averageUnitPrice'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='利润额' name='profitAmount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='利润率' name='profitRate'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户数量' name='customerCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='新客户数量' name='newCustomerCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='重复购买客户数量' name='repeatPurchaseCustomerCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售区域' name='salesRegion'>
                        <ui.Input placeholder='请输入销售区域' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='销售负责人' name='salesResponsiblePerson'>
                        <ui.Input placeholder='请输入销售负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户名称' name='mainCustomerName' rules={[{ required: false }]}>
                        <ui.Input placeholder='请输入主要客户名称' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户联系方式' name='mainCustomerContact'>
                        <ui.Input placeholder='请输入主要客户联系方式' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户所属公司' name='mainCustomerCompany'>
                        <ui.Input placeholder='请输入主要客户所属公司' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户行业' name='mainCustomerIndustry'>
                        <ui.Input placeholder='请输入主要客户行业' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户规模' name='mainCustomerScale'>
                        <ui.Select options={g.options['customer.scale']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户状态' name='mainCustomerStatus'>
                        <ui.Select options={g.options['customer.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='主要客户来源' name='mainCustomerSource'>
                        <ui.Select options={g.options['customer.source']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='报表 ID' name='reportId'>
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
