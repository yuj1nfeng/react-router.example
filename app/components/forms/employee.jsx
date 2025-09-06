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
                    <ui.Form.Item label='员工姓名' name='employeeName' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入员工姓名' prefix={<icon.UserOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='员工编号' name='employeeId' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入员工编号' prefix={<icon.BarcodeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='性别' name='gender' rules={[{ required: true }]} initialValue={'other'}>
                        <ui.Select options={g.options['gender']} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='部门' name='department' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入部门名称' prefix={<icon.TeamOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='职位' name='position' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入职位名称' prefix={<icon.BriefcaseOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='入职日期' name='entryDate' rules={[{ required: true }]}>
                        <ui.DatePicker placeholder='请选择入职日期' />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='联系电话' name='phoneNumber' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入联系电话' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='邮箱' name='email' rules={[{ type: 'email' }]}>
                        <ui.Input placeholder='请输入邮箱' prefix={<icon.MailOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='身份证号' name='idNumber' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入身份证号' prefix={<icon.IdcardOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='家庭住址' name='address' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入家庭住址' prefix={<icon.HomeOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='紧急联系人' name='emergencyContact' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入紧急联系人姓名' prefix={<icon.ContactsOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='紧急联系人电话' name='emergencyContactPhone' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入紧急联系人电话' prefix={<icon.PhoneOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
                <ui.Col span={12}>
                    <ui.Form.Item label='薪资' name='salary' rules={[{ required: true }]}>
                        <ui.Input placeholder='请输入薪资' prefix={<icon.DollarCircleOutlined />} />
                    </ui.Form.Item>
                </ui.Col>
            </ui.Row>
        </ui.Form>
    );
};
