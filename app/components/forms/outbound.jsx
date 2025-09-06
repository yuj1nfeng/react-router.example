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
                    <ui.Form.Item label='出库单号' name='outboundNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='订单编号' name='orderNumber'>
                        <ui.Input placeholder='请输入关联订单编号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='产品 ID' name='productId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='产品名称' name='productName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入产品名称' prefix={<icon.ProductOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='产品编码' name='productCode'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库名称' name='warehouseName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入仓库名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='出库数量' name='outboundQuantity'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='出库日期' name='outboundDate'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户名称' name='customerName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户名称' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户联系方式' name='customerContact'>
                        <ui.Input placeholder='请输入客户联系方式' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='出库类型' name='outboundType'>
                        <ui.Select options={g.options['outbound.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库 ID' name='warehouseId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户 ID' name='customerId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='出库 ID' name='outboundId'>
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
