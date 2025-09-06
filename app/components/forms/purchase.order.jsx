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
                    <ui.Form.Item label='订单编号' name='orderNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='供应商名称' name='supplierName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入供应商名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='订单日期' name='orderDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择订单日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='交货日期' name='deliveryDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择交货日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='订单状态' name='orderStatus' initialValue='待发货'>
                        <ui.Select options={g.options['purchase.order.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='物品明细' name='itemDetails'>
                        <ui.Input.TextArea rows={4} placeholder='请输入物品明细' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='订单总价' name='orderTotalPrice' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0.01} step={0.01} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='运输方式' name='transportationMode' initialValue='快递'>
                        <ui.Select options={g.options['purchase.order.transportation.mode']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='收货地址' name='shippingAddress' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入收货地址' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='采购人' name='purchaser' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入采购人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='采购人联系方式' name='purchaserContact' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入采购人联系方式' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批人' name='approver'>
                        <ui.Input placeholder='请输入审批人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批状态' name='approvalStatus' initialValue='待审批'>
                        <ui.Select options={g.options['approval.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批意见' name='approvalRemark'>
                        <ui.Input.TextArea rows={2} placeholder='请输入审批意见' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='订单备注' name='orderRemarks' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入订单备注信息' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
