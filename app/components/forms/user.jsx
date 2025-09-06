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
                    <ui.Form.Item label='用户姓名' name='userName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入用户姓名' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户联系方式' name='userContact'>
                        <ui.Input placeholder='请输入用户联系方式' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户所属部门' name='userDepartment'>
                        <ui.Input placeholder='请输入用户所属部门' prefix={<icon.TeamOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户职位' name='userPosition'>
                        <ui.Input placeholder='请输入用户职位' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户状态' name='userStatus' initialValue='正常'>
                        <ui.Select options={g.options['user.status']} />
                    </ui.Form.Item>
                </ui.Col>

                <ui.Col span={12}>
                    <ui.Form.Item label='负责人' name='responsiblePerson'>
                        <ui.Input placeholder='请输入负责人姓名' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户地址' name='userAddress'>
                        <ui.Input placeholder='请输入用户地址' prefix={<icon.HomeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='用户邮箱' name='userEmail' rules={[{ type: 'email' }]}>
                        <ui.Input placeholder='请输入用户邮箱' prefix={<icon.MailOutlined />} />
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
