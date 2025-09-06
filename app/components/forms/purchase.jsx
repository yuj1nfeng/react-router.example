import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                {/* 采购申请部分 */}
                <ui.Col span={12}>
                    <ui.Form.Item label='申请单号' name='applicationNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='申请人' name='applicant' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入申请人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='申请部门' name='applicationDepartment' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入申请部门' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='申请日期' name='applicationDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择申请日期' />
                    </ui.Form.Item>
                </ui.Col>
                {/* 采购订单部分 */}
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
                {/* 供应商管理部分 */}
                <ui.Col span={12}>
                    <ui.Form.Item label='供应商联系人' name='supplierContact' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入供应商联系人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='供应商联系电话' name='supplierPhone' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入供应商联系电话' />
                    </ui.Form.Item>
                </ui.Col>
                {/* 采购合同管理部分 */}
                <ui.Col span={12}>
                    <ui.Form.Item label='合同编号' name='contractNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='合同签订日期' name='contractSignDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择合同签订日期' />
                    </ui.Form.Item>
                </ui.Col>
                {/* 采购到货与验收管理部分 */}
                <ui.Col span={12}>
                    <ui.Form.Item label='到货单号' name='arrivalNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='到货日期' name='arrivalDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择到货日期' />
                    </ui.Form.Item>
                </ui.Col>
                {/* 采购付款管理部分 */}
                <ui.Col span={12}>
                    <ui.Form.Item label='付款单号' name='paymentNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='付款日期' name='paymentDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择付款日期' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
