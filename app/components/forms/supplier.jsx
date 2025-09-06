import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import dayjs from 'dayjs';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, submitText = '提交', ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={initialValues} {...restProps}>
            <ui.Tabs
                items={[
                    {
                        key: 'basic',
                        label: '基本信息',
                        children: (
                            <ui.Row gutter={16}>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='供应商名称' name='name' rules={[{ required: true }]}>
                                        <ui.Input placeholder='请输入供应商名称' />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='简称' name='shortName'>
                                        <ui.Input placeholder='请输入简称' />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='供应商等级' name='level' rules={[{ required: true }]} initialValue={g.options['supplier.level'][0].value}>
                                        <ui.Select options={g.options['supplier.level']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='状态' name='status' initialValue={g.options['supplier.status'][0].value}>
                                        <ui.Select options={g.options['supplier.status']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='企业性质' name='nature' initialValue={g.options['supplier.nature'][0].value}>
                                        <ui.Select options={g.options['supplier.nature']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='企业规模' name='scale' initialValue={g.options['supplier.scale'][0].value}>
                                        <ui.Select options={g.options['supplier.scale']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='法人代表' name='legalPerson'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='注册日期' name='registerDate' initialValue={dayjs()}>
                                        <ui.DatePicker style={{ width: '100%' }} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='注册资本' name='registerCapital'>
                                        <ui.InputNumber style={{ width: '100%' }} min={0} precision={2} addonAfter='万元' />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='公司网站' name='website'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={24}>
                                    <ui.Form.Item label='注册地址' name='registerAddress' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={24}>
                                    <ui.Form.Item label='经营范围' name='businessScope' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                                        <ui.Input.TextArea rows={4} />
                                    </ui.Form.Item>
                                </ui.Col>
                            </ui.Row>
                        )
                    },
                    {
                        key: 'contact',
                        label: '联系信息',
                        children: (
                            <ui.Row gutter={16}>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='联系人' name='contactName' rules={[{ required: true }]}>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='职位' name='contactPosition'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='联系电话' name='contactPhone' rules={[{ required: true }]}>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='电子邮箱' name='contactEmail' rules={[{ type: 'email' }]}>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={24}>
                                    <ui.Form.Item label='办公地址' name='officeAddress' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                            </ui.Row>
                        )
                    },
                    {
                        key: 'finance',
                        label: '财务信息',
                        children: (
                            <ui.Row gutter={16}>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='税号' name='taxId'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='开户银行' name='bankName'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='开户支行' name='bankBranch'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='银行账号' name='bankAccount'>
                                        <ui.Input />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='结算币种' name='currency' initialValue={g.options['currency'][0].value}>
                                        <ui.Select options={g.options['currency']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='付款方式' name='paymentMethod' initialValue={g.options['payment.method'][0].value}>
                                        <ui.Select options={g.options['payment.method']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='付款条件' name='paymentTerm' initialValue={g.options['supplier.payment.term'][0].value}>
                                        <ui.Select options={g.options['supplier.payment.term']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='结算周期' name='settlementCycle' initialValue={g.options['settlement.cycle'][0].value}>
                                        <ui.Select options={g.options['settlement.cycle']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='信用额度' name='creditLimit'>
                                        <ui.InputNumber style={{ width: '100%' }} min={0} precision={2} formatter={(value) => `￥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                                    </ui.Form.Item>
                                </ui.Col>
                            </ui.Row>
                        )
                    },
                    {
                        key: 'business',
                        label: '业务信息',
                        children: (
                            <ui.Row gutter={16}>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='业务类型' name='businessType' initialValue={g.options['supplier.business.type'][0].value}>
                                        <ui.Select options={g.options['supplier.business.type']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='行业类型' name='industryType' initialValue={g.options['supplier.industry.type'][0].value}>
                                        <ui.Select options={g.options['supplier.industry.type']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='合作方式' name='cooperation' initialValue={g.options['supplier.cooperation.mode'][0].value}>
                                        <ui.Select options={g.options['supplier.cooperation.mode']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={12}>
                                    <ui.Form.Item label='合作期限' name='cooperationTerm' initialValue={g.options['supplier.cooperation.term'][0].value}>
                                        <ui.Select options={g.options['supplier.cooperation.term']} />
                                    </ui.Form.Item>
                                </ui.Col>
                                <ui.Col span={24}>
                                    <ui.Form.Item label='标签' name='tags' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                                        <ui.Select mode='tags' style={{ width: '100%' }} placeholder='请输入标签' options={[]} />
                                    </ui.Form.Item>
                                </ui.Col>
                            </ui.Row>
                        )
                    }
                ]}
            />
        </ui.Form>
    );
};
