import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {

    return (
        <ui.Form form={form} layout="horizontal" labelCol={{ span: 6 }} wrapperCol={{ span: 18 }}
            initialValues={initialValues} {...restProps}>


            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='凭证编号' name='voucherCode' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入凭证编号' prefix={<icon.BarcodeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='凭证日期' name='voucherDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择凭证日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='分录序号' name='entrySequence' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={1} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='会计科目' name='accountSubject' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入会计科目' prefix={<icon.BookOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='借方金额' name='debitAmount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入借方金额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='贷方金额' name='creditAmount' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入贷方金额' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='辅助核算项目' name='auxiliaryItem' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入辅助核算项目' prefix={<icon.TagsOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='摘要' name='summary' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入摘要' prefix={<icon.InfoCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='制单人' name='preparer' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入制单人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审核人' name='auditor' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入审核人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审核日期' name='auditDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择审核日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='过账人' name='poster' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入过账人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='过账日期' name='postDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择过账日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='关联凭证编号' name='relatedVoucherCode' rules={[{ required: false }]}>
                        <ui.Input placeholder='请输入关联凭证编号' prefix={<icon.LinkOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='备注' name='remark' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};