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
                    <ui.Form.Item label='盘点单号' name='inventoryCountNumber'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库名称' name='warehouseName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入仓库名称' prefix={<icon.HomeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='盘点日期' name='inventoryCountDate'>
                        <ui.DatePicker />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='盘点类型' name='inventoryCountType'>
                        <ui.Select options={g.options['inventory.count.type']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='参与盘点人员' name='participants'>
                        <ui.Input placeholder='请输入参与盘点人员姓名，多个用逗号隔开' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='实际盘点数量' name='actualCountQuantity'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='系统记录数量' name='systemRecordQuantity'>
                        <ui.InputNumber style={{ width: '100%' }} min={0} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='差异数量' name='quantityDifference'>
                        <ui.InputNumber style={{ width: '100%' }} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='差异原因' name='differenceReason'>
                        <ui.Input placeholder='请输入差异原因' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='处理状态' name='processingStatus' initialValue='未处理'>
                        <ui.Select options={g.options['processing.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='仓库 ID' name='warehouseId'>
                        <ui.Input placeholder='系统自动生成' disabled />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='盘点 ID' name='inventoryCountId'>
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
