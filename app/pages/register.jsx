import React from 'react';
import { Form, Input, Button, Checkbox, message, Row, Col } from 'antd';
import { UserOutlined, LockOutlined, MobileOutlined, MailOutlined } from '@ant-design/icons';
import * as rr from "react-router";
import '#app/styles/login.less';



export default () => {
    const [form] = Form.useForm();
    const [countdown, setCountdown] = React.useState(0);
    const [loading, setLoading] = React.useState(false);

    const navigate = rr.useNavigate();

    // 发送验证码
    const sendVerificationCode = async () => {
        try {
            const mobile = form.getFieldValue('mobile');
            if (!mobile) {
                message.error('请输入手机号');
                return;
            }
            if (!/^1[3-9]\d{9}$/.test(mobile)) {
                message.error('请输入正确的手机号');
                return;
            }

            setLoading(true);
            // TODO: 调用发送验证码接口
            await new Promise(resolve => setTimeout(resolve, 1000));
            message.success('验证码已发送');
            setCountdown(60);
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } catch (error) {
            message.error('发送验证码失败');
        } finally {
            setLoading(false);
        }
    };

    // 处理注册
    const handleRegister = async values => {
        try {
            setLoading(true);
            // TODO: 调用注册接口
            await new Promise(resolve => setTimeout(resolve, 1000));
            message.success('注册成功');
            navigate('/login');
        } catch (error) {
            message.error('注册失败');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container' style={{}}>
            {/* 左侧品牌区域 */}
            <div className='brand'>
                <div className='brandContent'>
                    <h1>企业资源管理系统</h1>
                    <p>高效、智能的一体化管理平台，助力企业数字化转型</p>
                    <div className='illustration'>
                        <img src="https://gw.alipayobjects.com/zos/rmsportal/SVDdpZEbAlWBFuRGIIIL.svg" alt="系统插图" />
                    </div>
                </div>
            </div>

            {/* 右侧登录表单 */}
            <div className='form'>
                <div className='formContent'>
                    <div className='logo' >
                        <img src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" alt="Logo" />
                        <h2>欢迎登录</h2>
                    </div>

                    <Form form={form} name="register" onFinish={handleRegister} autoComplete="off" layout="vertical">
                        <Form.Item
                            name="username"
                            label="用户名"
                            rules={[
                                { required: true, message: '请输入用户名' },
                                { min: 4, message: '用户名至少4个字符' },
                                { max: 20, message: '用户名最多20个字符' }
                            ]}>
                            <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            label="密码"
                            rules={[
                                { required: true, message: '请输入密码' },
                                { min: 6, message: '密码至少6个字符' },
                                { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/, message: '密码必须包含大小写字母和数字' }
                            ]}>
                            <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
                        </Form.Item>

                        <Form.Item
                            name="confirmPassword"
                            label="确认密码"
                            dependencies={['password']}
                            rules={[
                                { required: true, message: '请确认密码' },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('两次输入的密码不一致'));
                                    }
                                })
                            ]}>
                            <Input.Password prefix={<LockOutlined />} placeholder="请确认密码" />
                        </Form.Item>

                        <Form.Item
                            name="mobile"
                            label="手机号"
                            rules={[
                                { required: true, message: '请输入手机号' },
                                { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
                            ]}>
                            <Input prefix={<MobileOutlined />} placeholder="请输入手机号" />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            label="邮箱"
                            rules={[
                                { required: true, message: '请输入邮箱' },
                                { type: 'email', message: '请输入正确的邮箱地址' }
                            ]}>
                            <Input prefix={<MailOutlined />} placeholder="请输入邮箱" />
                        </Form.Item>

                        <Form.Item
                            name="verificationCode"
                            label="验证码"
                            rules={[
                                { required: true, message: '请输入验证码' },
                                { len: 6, message: '验证码为6位数字' }
                            ]}>
                            <Row gutter={8}>
                                <Col span={16}>
                                    <Input placeholder="请输入验证码" />
                                </Col>
                                <Col span={8}>
                                    <Button block onClick={sendVerificationCode} disabled={countdown > 0}>
                                        {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                                    </Button>
                                </Col>
                            </Row>
                        </Form.Item>

                        <Form.Item>
                            <Button type="primary" htmlType="submit" block loading={loading}>
                                注册
                            </Button>
                        </Form.Item>

                        <div className='footer'>
                            已有账号？<a onClick={() => navigate('/login')}>立即登录</a>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};
