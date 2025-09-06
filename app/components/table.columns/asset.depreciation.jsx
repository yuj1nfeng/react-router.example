
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '资产编号', dataIndex: 'assetId', width: 120 },
    { title: '资产名称', dataIndex: 'assetName', width: 180 },
    { title: '资产类别', dataIndex: 'assetCategory', width: 100, render: (value) => dic['asset.category'][value] ?? '' },
    { title: '购置日期', dataIndex: 'purchaseDate', width: 120 },
    { title: '使用年限', dataIndex: 'usefulLife', width: 100 },
    { title: '折旧方法', dataIndex: 'depreciationMethod', width: 160, render: (value) => dic['depreciation.method'][value] ?? '' },
    { title: '原值', dataIndex: 'originalValue', width: 100 },
    { title: '累计折旧', dataIndex: 'accumulatedDepreciation', width: 100 },
    { title: '本期折旧', dataIndex: 'currentDepreciation', width: 100 },
    { title: '净值', dataIndex: 'netValue', width: 100 },
    { title: '使用部门', dataIndex: 'usingDepartment', width: 150 },
    { title: '资产状态', dataIndex: 'assetStatus' },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
