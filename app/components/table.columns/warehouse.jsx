
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '仓库名称', dataIndex: 'warehouseName', width: 200 },
    { title: '仓库类型', dataIndex: 'warehouseType', width: 150, render: (value) => dic['warehouse.type'][value] ?? '' },
    { title: '仓库面积', dataIndex: 'warehouseArea', width: 120 },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 150 },
    { title: '联系电话', dataIndex: 'contactPhone', width: 150 },
    { title: '仓库状态', dataIndex: 'warehouseStatus', render: (value) => dic['warehouse.status'][value] ?? '' },
    { title: '仓库地址', dataIndex: 'warehouseAddress', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '仓库 ID', dataIndex: 'warehouseId', hidden: true }

];
