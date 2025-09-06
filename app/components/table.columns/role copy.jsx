
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '角色名称', dataIndex: 'name', width: 180 },
    { title: '角色编码', dataIndex: 'code', width: 180 },
    { title: '数据权限', dataIndex: 'dataScope', width: 120, render: (value) => dic['role.data.scope'][value] ?? '' },
    { title: '状态', dataIndex: 'status', width: 100, render: (value) => dic['role.status'][value] ?? '' },
    { title: '描述', dataIndex: 'description', hidden: true }

];
