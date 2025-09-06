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
                    <ui.Form.Item label='调拨单号' name='transferCode' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入调拨单号' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='调出仓库' name='sourceWarehouse' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入调出仓库' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='调入仓库' name='targetWarehouse' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入调入仓库' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='物资名称' name='itemName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入物资名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='规格型号' name='specification'>
                        <ui.Select
                            options={[
                                { label: '型号A', value: '型号A' },
                                { label: '型号B', value: '型号B' },
                                { label: '型号C', value: '型号C' },
                                { label: '型号D', value: '型号D' }
                            ]}
                        />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='数量' name='quantity' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={1} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='单位' name='unit'>
                        <ui.Select options={g.options['unit']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='调拨日期' name='transferDate' rules={[{ required: true }]}>
                        <ui.DatePicker style={{ width: '100%' }} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='状态' name='status' initialValue='draft'>
                        <ui.Select options={g.options['transfer.status']} />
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
