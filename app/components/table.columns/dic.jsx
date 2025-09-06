
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '字典编码', dataIndex: 'code', width: 200, ellipsis: true, },
    { title: '字典名称', dataIndex: 'name', width: 200, ellipsis: true, },
    { title: '字典选项', dataIndex: 'options', ellipsis: true, render: (value) => <span>{value}</span> },

];
