
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '部门名称', dataIndex: 'name', width: 150 },
    { title: '部门编码', dataIndex: 'code', width: 120 },
    { title: '排序', dataIndex: 'orderNum', width: 80 },
    { title: '负责人', dataIndex: 'leader', width: 100 },
    { title: '联系电话', dataIndex: 'phone', width: 120 },
    { title: '邮箱', dataIndex: 'email', width: 180, ellipsis: true },
    // { title: '状态', dataIndex: 'status', width: 100, render: (value) => dic['dept.status'][value] ?? '' },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '创建人', dataIndex: 'createBy', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '更新人', dataIndex: 'updateBy', hidden: true },
    { title: '备注', dataIndex: 'remark', hidden: true }

];
