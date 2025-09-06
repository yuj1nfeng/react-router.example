
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { "title": "物料编号", "dataIndex": "materialId", "width": 150 },
    { "title": "物料名称", "dataIndex": "materialName", "width": 200 },
    { "title": "规格型号", "dataIndex": "specification", "width": 180 },
    { "title": "单位", "dataIndex": "unit", "width": 80 },
    { "title": "物料类别", "dataIndex": "materialType", "width": 120 },
    { "title": "库存数量", "dataIndex": "inventoryQuantity", "width": 120 },
    { "title": "采购价格", "dataIndex": "purchasePrice", "width": 120 },
    { "title": "供应商名称", "dataIndex": "supplierName", "width": 200 },
    { "title": "供应商联系方式", "dataIndex": "supplierContact", "width": 150 },
    { "title": "最近入库时间", "dataIndex": "lastInboundTime", "width": 150 },
    { "title": "最近出库时间", "dataIndex": "lastOutboundTime", "width": 150 },
    { "title": "存储位置", "dataIndex": "storageLocation", "width": 180 },
    { "title": "物料状态", "dataIndex": "materialStatus", "width": 100 },
    { "title": "备注", "dataIndex": "remarks", "hidden": true }
];
