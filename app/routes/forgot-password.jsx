import React, { useState } from 'react';
import { Form, Input, Button, message, Steps } from 'antd';
import * as icon from '@ant-design/icons';
import { history } from 'umi';
import styles from '#app/styles/login.less';

const { Step } = Steps;

export default () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);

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

    // 验证手机号和验证码
    const handleVerify = async values => {
        try {
            setLoading(true);
            // TODO: 调用验证接口
            await new Promise(resolve => setTimeout(resolve, 1000));
            setCurrentStep(1);
        } catch (error) {
            message.error('验证失败');
        } finally {
            setLoading(false);
        }
    };

    // 重置密码
    const handleReset = async values => {
        try {
            setLoading(true);
            // TODO: 调用重置密码接口
            await new Promise(resolve => setTimeout(resolve, 1000));
            message.success('密码重置成功');
            history.push('/login');
        } catch (error) {
            message.error('密码重置失败');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        {
            title: '验证身份',
            content: (
                <Form form={form} name="verify" onFinish={handleVerify} autoComplete="off" size="large">
                    <Form.Item
                        name="mobile"
                        rules={[
                            { required: true, message: '请输入手机号' },
                            { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }
                        ]}>
                        <Input prefix={<icon.MobileOutlined />} placeholder="请输入手机号" />
                    </Form.Item>

                    <Form.Item
                        name="verificationCode"
                        rules={[
                            { required: true, message: '请输入验证码' },
                            { len: 6, message: '验证码为6位数字' }
                        ]}>
                        <Input
                            placeholder="请输入验证码"
                            addonAfter={
                                <Button type="link" onClick={sendVerificationCode} disabled={countdown > 0}>
                                    {countdown > 0 ? `${countdown}秒后重试` : '获取验证码'}
                                </Button>
                            }
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            下一步
                        </Button>
                    </Form.Item>
                </Form>
            )
        },
        {
            title: '重置密码',
            content: (
                <Form name="reset" onFinish={handleReset} autoComplete="off" size="large">
                    <Form.Item
                        name="password"
                        rules={[
                            { required: true, message: '请输入新密码' },
                            { min: 6, message: '密码至少6个字符' },
                            { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/, message: '密码必须包含大小写字母和数字' }
                        ]}>
                        <Input.Password prefix={<icon.LockOutlined />} placeholder="请输入新密码" />
                    </Form.Item>

                    <Form.Item
                        name="confirmPassword"
                        dependencies={['password']}
                        rules={[
                            { required: true, message: '请确认新密码' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('两次输入的密码不一致'));
                                }
                            })
                        ]}>
                        <Input.Password prefix={<icon.LockOutlined />} placeholder="请确认新密码" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            完成
                        </Button>
                    </Form.Item>
                </Form>
            )
        }
    ];

    return (
        <div className={styles.container}>
            {/* 左侧品牌区域 */}
            <div className={styles.brand}>
                <div className={styles.brandContent}>
                    <h1>找回密码</h1>
                    <p>通过手机号验证重置您的账户密码</p>
                    <div className={styles.illustration}>
                        <img src="https://gw.alipayobjects.com/zos/rmsportal/SVDdpZEbAlWBFuRGIIIL.svg" alt="系统插图" />
                    </div>
                </div>
            </div>

            {/* 右侧表单区域 */}
            <div className={styles.form}>
                <div className={styles.formContent}>
                    <div className={styles.logo}>
                        <img src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" alt="Logo" />
                        <h2>找回密码</h2>
                    </div>

                    <Steps current={currentStep} className={styles.steps}>
                        {steps.map(item => (
                            <Step key={item.title} title={item.title} />
                        ))}
                    </Steps>

                    <div className={styles.stepsContent}>{steps[currentStep].content}</div>

                    <div className={styles.footer}>
                        <a onClick={() => history.push('/login')}>返回登录</a>
                    </div>
                </div>
            </div>
        </div>
    );
};
