import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import dayjs from 'dayjs';
import g from '#app/config/global';

export default ({ form, initialValues = {}, onFinish, loading = false, submitText = '提交', ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ maxWidth: 800, margin: '24px auto' }} onFinish={onFinish} initialValues={initialValues} {...restProps}>
            <ui.Row gutter={16}>
                <ui.Col span={12}>
                    <ui.Form.Item label="字典名称" name="name" rules={[{ required: true }]}>
                        <ui.Input placeholder="请输入字典名称" />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label="字典编码" name="code" rules={[{ required: true }]}>
                        <ui.Input placeholder="请输入字典编码" />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={24}>
                    <ui.Form.Item label="字典选项" name="options" rules={[{ required: true }]} labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                        <ui.Input.TextArea rows={6} />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
