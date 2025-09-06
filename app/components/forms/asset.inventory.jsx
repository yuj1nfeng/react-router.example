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
                    <ui.Form.Item label='资产编号' name='assetCode' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入资产编号' prefix={<icon.BarcodeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='资产名称' name='assetName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入资产名称' prefix={<icon.ContainerOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='资产类别' name='assetCategory' rules={[{ required: true }]} initialValue='fixedAssets'>
                        <ui.Select options={g.options['accet.category']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='规格型号' name='specificationModel'>
                        <ui.Input placeholder='请输入规格型号' prefix={<icon.TagsOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='购置日期' name='purchaseDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择购置日期' format='YYYY-MM-DD' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='购置金额' name='purchaseAmount' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入购置金额' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='使用部门' name='useDepartment' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入使用部门' prefix={<icon.OfficeBuildingOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='使用人' name='user'>
                        <ui.Input placeholder='请输入使用人姓名' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='存放地点' name='storageLocation' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入存放地点' prefix={<icon.HomeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='盘点数量' name='inventoryQuantity' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入盘点数量' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='账存数量' name='bookQuantity' rules={[{ required: true }]}>
                        <ui.InputNumber style={{ width: '100%' }} min={0} placeholder='请输入账存数量' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='资产状态' name='assetStatus' initialValue='normalUse'>
                        <ui.Select options={g.options['accet.category']} />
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
