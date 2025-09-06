import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ margin: '24px auto' }} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label='角色名称' name='name' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入角色名称' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='角色编码' name='code' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入角色编码' disabled={initialValues?.id} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='状态' name='status' initialValue='disabled'>
                        <ui.Radio.Group options={g.options['role.status']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='数据权限' name='dataScope' initialValue='dept'>
                        <ui.Select options={g.options['role.data.scope']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={24}>
                    <ui.Form.Item label='描述' name='description' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={4} placeholder='请输入角色描述' />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
