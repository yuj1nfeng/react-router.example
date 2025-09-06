
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '盘点单号', dataIndex: 'inventoryCountNumber', width: 180 },
    { title: '仓库 ID', dataIndex: 'warehouseId', width: 150, hidden: true },
    { title: '仓库名称', dataIndex: 'warehouseName', width: 200 },
    { title: '盘点日期', dataIndex: 'inventoryCountDate', width: 150 },
    { title: '盘点类型', dataIndex: 'inventoryCountType', width: 150, render: (value) => dic['inventory.count.type'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 150 },
    { title: '参与盘点人员', dataIndex: 'participants', width: 200 },
    { title: '实际盘点数量', dataIndex: 'actualCountQuantity', width: 120 },
    { title: '系统记录数量', dataIndex: 'systemRecordQuantity', width: 120 },
    { title: '差异数量', dataIndex: 'quantityDifference', width: 120 },
    { title: '处理状态', dataIndex: 'processingStatus', width: 120, render: (value) => dic['inventory.count.type'][value] ?? '' },

    { title: '差异原因', dataIndex: 'differenceReason', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '盘点 ID', dataIndex: 'inventoryCountId', hidden: true }
];
