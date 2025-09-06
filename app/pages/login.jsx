import React from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import * as icon from '@ant-design/icons';
import * as rr from "react-router";
import '#app/styles/login.less';

export default () => {
    const [form] = Form.useForm();
    const navigate = rr.useNavigate();

    const onFinish = (values) => {
        console.log('登录信息:', values);
        // todo: 这里添加登录逻辑
        message.success('登录成功！');
        navigate('/');
    };

    return (
        <div className='container' style={{}}>
            {/* 左侧品牌区域 */}
            <div className='brand'>
                <div className='brandContent'>
                    <h1>企业资源管理系统</h1>
                    <p>高效、智能的一体化管理平台，助力企业数字化转型</p>
                    <div className='illustration'>
                        <img src='https://gw.alipayobjects.com/zos/rmsportal/SVDdpZEbAlWBFuRGIIIL.svg' alt='系统插图' />
                    </div>
                </div>
            </div>

            {/* 右侧登录表单 */}
            <div className='form'>
                <div className='formContent'>
                    <div className='logo'>
                        <img src='https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg' alt='Logo' />
                        <h2>欢迎登录</h2>
                    </div>

                    <Form form={form} name='login' onFinish={onFinish} initialValues={{ remember: true }} size='large'>
                        <Form.Item name='username' rules={[{ required: true, message: '请输入用户名!' }]}>
                            <Input prefix={<icon.UserOutlined />} placeholder='用户名' />
                        </Form.Item>

                        <Form.Item name='password' rules={[{ required: true, message: '请输入密码!' }]}>
                            <Input.Password prefix={<icon.LockOutlined />} placeholder='密码' />
                        </Form.Item>

                        <Form.Item>
                            <Form.Item name='remember' valuePropName='checked' noStyle>
                                <Checkbox>记住我</Checkbox>
                            </Form.Item>
                            <a className='forgot' onClick={() => navigate('/forgot-password')}>
                                忘记密码
                            </a>
                        </Form.Item>

                        <Form.Item>
                            <Button type='primary' htmlType='submit' className='submit'>
                                登录
                            </Button>
                        </Form.Item>

                        <div className='footer'>
                            <span>还没有账号？</span>
                            <a onClick={() => navigate('/register')}>立即注册</a>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};
