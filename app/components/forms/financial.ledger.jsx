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
                    <ui.Form.Item label='凭证编号' name='voucherNumber' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入凭证编号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='凭证日期' name='voucherDate'>
                        <ui.DatePicker placeholder='请选择凭证日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='会计期间' name='accountingPeriod'>
                        <ui.DatePicker picker='month' placeholder='请选择会计期间' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='摘要' name='summary'>
                        <ui.Input placeholder='请输入摘要' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='会计科目' name='accountSubject'>
                        <ui.Input placeholder='请输入会计科目' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='借方金额' name='debitAmount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='贷方金额' name='creditAmount'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='余额' name='balance'>
                        <ui.InputNumber style={{ width: '100%' }} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='业务类型' name='businessType'>
                        <ui.Select options={g.options['financial.voucher.business.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='制单人' name='preparer'>
                        <ui.Input placeholder='请输入制单人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='审核人' name='approver'>
                        <ui.Input placeholder='请输入审核人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='记账人' name='bookkeeper'>
                        <ui.Input placeholder='请输入记账人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='附件张数' name='attachmentCount'>
                        <ui.InputNumber style={{ width: '100%' }} min={1} />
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
