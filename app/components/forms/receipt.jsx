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
                    <ui.Form.Item label='收款单号' name='code' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入收款单号' prefix={<icon.BarcodeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户名称' name='customerName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户名称' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='客户ID' name='customerId' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入客户ID' prefix={<icon.IdcardOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='收款金额' name='amount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入收款金额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='币种' name='currency' rules={[{ required: true }]}>
                        <ui.Select options={g.options['currency']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='汇率' name='exchangeRate' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入汇率' prefix={<icon.EnvironmentOutlined />} />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='付款方式' name='paymentMethod' rules={[{ required: true }]}>
                        <ui.Select options={g.options['payment.method']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='收款状态' name='status' rules={[{ required: true }]}>
                        <ui.Select options={g.options['receipt.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='付款日期' name='paymentDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择付款日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='到期日' name='dueDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择到期日' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='开户银行名称' name='bankName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入开户银行名称' prefix={<icon.BankOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='银行账号' name='bankAccount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入银行账号' prefix={<icon.BankOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='开户行' name='bankBranch' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入开户行' prefix={<icon.BankOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='国际汇款代码' name='swiftCode' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入国际汇款代码' prefix={<icon.AccountBookTwoTone />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='备注' name='remark'>
                        <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='业务类型' name='businessType' rules={[{ required: true }]}>
                        <ui.Select options={g.options['receipt.business.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='结算方式' name='settlementType' rules={[{ required: true }]}>
                        <ui.Select options={g.options['settlement.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批人' name='approver' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入审批人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审批意见' name='approveRemark'>
                        <ui.Input.TextArea rows={4} placeholder='请输入审批意见' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='关联单号' name='relationCode' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入关联单号' prefix={<icon.LinkOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='关联金额' name='relationAmount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入关联金额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='差额' name='difference' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入差额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='发票类型' name='invoiceInfo.type' rules={[{ required: true }]}>
                        <ui.Select options={g.options['invoice.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='发票代码' name='invoiceInfo.code' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入发票代码' prefix={<icon.BarcodeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='发票金额' name='invoiceInfo.amount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入发票金额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='税率' name='invoiceInfo.taxRate' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入税率' prefix={<icon.AlibabaOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='税额' name='invoiceInfo.taxAmount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入税额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
