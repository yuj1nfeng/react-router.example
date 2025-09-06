import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import g from '#app/config/global';

import * as icon from '@ant-design/icons';
export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库名称' name='warehouseName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入仓库名称' />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='仓库类型' name='warehouseType' initialValue={g.options['warehouse.type'][0].value}>
                        <ui.Select options={g.options['warehouse.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库面积' name='warehouseArea'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='最大库存量' name='maxInventory'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='当前库存量' name='currentInventory'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='联系电话' name='contactPhone'>
                        <ui.Input placeholder='请输入联系电话' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库状态' name='warehouseStatus' initialValue={g.options['warehouse.status'][0].value}>
                        <ui.Select options={g.options['warehouse.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='仓库地址' name='warehouseAddress' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input placeholder='请输入仓库地址' prefix={<icon.HomeOutlined />} />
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
