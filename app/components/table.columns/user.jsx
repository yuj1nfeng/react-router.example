
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '用户名', dataIndex: 'username', width: 150 },
    { title: '用户昵称', dataIndex: 'nickname', width: 150 },
    { title: '用户邮箱', dataIndex: 'email', width: 180 },
    { title: '用户手机', dataIndex: 'phone', width: 150 },
    { title: '用户角色', dataIndex: 'role', width: 150 },
    { title: '用户状态', dataIndex: 'status', width: 150 },
    { title: '上次登录时间', dataIndex: 'lastLoginTime', width: 150 },

    { title: '用户备注', dataIndex: 'remark', hidden: true },
    { title: '用户头像', dataIndex: 'avatar', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true }

];
