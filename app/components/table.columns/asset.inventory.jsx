
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '资产编号', dataIndex: 'assetCode' },
    { title: '资产名称', dataIndex: 'assetName' },
    { title: '资产类别', dataIndex: 'assetCategory' },
    { title: '规格型号', dataIndex: 'specificationModel' },
    { title: '购置日期', dataIndex: 'purchaseDate' },
    { title: '购置金额', dataIndex: 'purchaseAmount' },
    { title: '使用部门', dataIndex: 'useDepartment', ellipsis: true },
    { title: '使用人', dataIndex: 'user' },
    { title: '存放地点', dataIndex: 'storageLocation', ellipsis: true },
    { title: '盘点数量', dataIndex: 'inventoryQuantity' },
    { title: '账存数量', dataIndex: 'bookQuantity' },
    { title: '盘盈数量', dataIndex: 'surplusQuantity' },
    { title: '盘亏数量', dataIndex: 'deficitQuantity' },
    { title: '盘盈金额', dataIndex: 'surplusAmount' },
    { title: '盘亏金额', dataIndex: 'deficitAmount' },
    { title: '资产状态', dataIndex: 'assetStatus' },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
