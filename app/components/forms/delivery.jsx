import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import g from '#app/config/global';

export default ({ form, initialValues = {}, loading = false, ...restProps }) => {
    return (
        <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={initialValues} {...restProps}>
            <ui.Form.Item
                label='仓库编码'
                name='code'
                rules={[
                    { required: true, message: '请输入仓库编码' },
                    { pattern: /^[A-Z0-9]{6,8}$/, message: '仓库编码格式不正确' }
                ]}>
                <ui.Input placeholder='请输入仓库编码' />
            </ui.Form.Item>

            <ui.Form.Item label='仓库名称' name='name' rules={[{ required: true, message: '请输入仓库名称' }]}>
                <ui.Input placeholder='请输入仓库名称' />
            </ui.Form.Item>

            <ui.Form.Item label='仓库类型' name='type' rules={[{ required: true, message: '请选择仓库类型' }]}>
                <ui.Select placeholder='请选择仓库类型' options={g.options['warehouse.type']}></ui.Select>
            </ui.Form.Item>

            <ui.Form.Item
                label='仓库面积'
                name='area'
                rules={[
                    { required: true, message: '请输入仓库面积' },
                    { pattern: /^\d+(\.\d{1,2})?$/, message: '请输入正确的面积' }
                ]}>
                <ui.InputNumber style={{ width: '100%' }} placeholder='请输入仓库面积' min={0} precision={2} addonAfter='㎡' />
            </ui.Form.Item>

            <ui.Form.Item
                label='仓库容量'
                name='capacity'
                rules={[
                    { required: true, message: '请输入仓库容量' },
                    { pattern: /^\d+(\.\d{1,2})?$/, message: '请输入正确的容量' }
                ]}>
                <ui.InputNumber style={{ width: '100%' }} placeholder='请输入仓库容量' min={0} precision={2} addonAfter='m³' />
            </ui.Form.Item>

            <ui.Form.Item label='仓库地址' name='address' rules={[{ required: true, message: '请输入仓库地址' }]}>
                <ui.Input.TextArea placeholder='请输入仓库地址' rows={3} />
            </ui.Form.Item>

            <ui.Form.Item label='管理员' name='manager' rules={[{ required: true, message: '请输入管理员姓名' }]}>
                <ui.Input placeholder='请输入管理员姓名' />
            </ui.Form.Item>

            <ui.Form.Item
                label='联系电话'
                name='phone'
                rules={[
                    { required: true, message: '请输入联系电话' },
                    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码' }
                ]}>
                <ui.Input placeholder='请输入联系电话' />
            </ui.Form.Item>

            <ui.Form.Item label='状态' name='status' initialValue='启用' rules={[{ required: true, message: '请选择状态' }]}>
                <ui.Select placeholder='请选择状态' options={g.options['warehouse.status']} />
            </ui.Form.Item>

            <ui.Form.Item label='描述' name='description'>
                <ui.Input.TextArea placeholder='请输入描述' rows={3} />
            </ui.Form.Item>
        </ui.Form>
    );
};
