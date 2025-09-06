
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '盘点明细 ID', dataIndex: 'inventoryCountDetailId', width: 150, hidden: true },
    { title: '盘点单号', dataIndex: 'inventoryCountNumber', width: 180 },
    { title: '产品 ID', dataIndex: 'productId', width: 150, hidden: true },
    { title: '产品名称', dataIndex: 'productName', width: 200 },
    { title: '产品编码', dataIndex: 'productCode', width: 150 },
    { title: '实际盘点数量', dataIndex: 'actualCountQuantity', width: 120 },
    { title: '系统记录数量', dataIndex: 'systemRecordQuantity', width: 120 },
    { title: '差异数量', dataIndex: 'quantityDifference', width: 120 },
    { title: '处理状态', dataIndex: 'processingStatus', width: 120, render: (value) => dic['inventory.count.type'][value] ?? '' },
    { title: '处理结果', dataIndex: 'processingResult', width: 300, ellipsis: true },

    { title: '差异原因', dataIndex: 'differenceReason', hidden: true },
    { title: '备注', dataIndex: 'remarks', width: 200, hidden: true }
];
