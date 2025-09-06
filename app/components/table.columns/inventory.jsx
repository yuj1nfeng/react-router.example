
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '仓库', dataIndex: 'warehouseId', width: 140, ellipsis: true, render: (value) => dic['warehouse'][value] ?? '' },
    { title: '物品编码', dataIndex: 'itemCode', width: 150 },
    { title: '物品名称', dataIndex: 'itemName', width: 200, ellipsis: true },
    { title: '单位', dataIndex: 'unit', width: 80, render: (value) => dic['unit'][value] ?? '' },
    { title: 'MIN', dataIndex: 'minWarningValue', width: 120 },
    { title: 'MAX', dataIndex: 'maxWarningValue', width: 120 },
    { title: '当前库存数量', dataIndex: 'currentInventoryQuantity', width: 120 },
    { title: '库存状态', dataIndex: 'inventoryWarningStatus', width: 120, render: (value) => dic['inventory.warning.status'][value] ?? '' },
    { title: '通知开关', dataIndex: 'notifyEnabled', width: 80, render: (value) => <ui.Switch checkedChildren='开' unCheckedChildren='关' checked={value} size='small' disabled /> },
    { title: '通知方式', dataIndex: 'notificationMethod', width: 120, render: (value) => dic['inventory.warning.method'][value] ?? '' },
    { title: '接收人邮箱', dataIndex: 'receiverEmail' },
    { title: '最近一次入库时间', dataIndex: 'lastStockInTime', hidden: true },
    { title: '最近一次出库时间', dataIndex: 'lastStockOutTime', hidden: true },
    { title: '最近盘点时间', dataIndex: 'lastInventoryCheckTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', width: 200, hidden: true },

    { title: '产品 ID', dataIndex: 'productId', hidden: true },
    { title: '备注', dataIndex: 'comment', hidden: true }

];
