
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '资产编号', dataIndex: 'assetId', width: 120 },
    { title: '资产名称', dataIndex: 'assetName', width: 180 },
    { title: '资产类别', dataIndex: 'assetCategory', width: 100, render: (value) => dic['asset.category'][value] ?? '' },
    { title: '购置日期', dataIndex: 'purchaseDate', width: 120 },
    { title: '购置金额', dataIndex: 'purchaseAmount', width: 120 },
    { title: '折旧方法', dataIndex: 'depreciationMethod', width: 160, render: (value) => dic['depreciation.method'][value] ?? '' },
    { title: '预计使用年限', dataIndex: 'expectedUsefulLife', width: 120 },
    { title: '已使用年限', dataIndex: 'usedLife', width: 120 },
    { title: '累计折旧', dataIndex: 'accumulatedDepreciation', width: 120 },
    { title: '净值', dataIndex: 'netValue' },

    { title: '使用部门', dataIndex: 'usingDepartment', hidden: true },
    { title: '使用人', dataIndex: 'user', hidden: true },
    { title: '资产状态', dataIndex: 'assetStatus', hidden: true },
    { title: '存放地点', dataIndex: 'storageLocation', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true }

];
