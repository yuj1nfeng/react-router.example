
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '报表名称', dataIndex: 'reportName', width: 200 },
    { title: '报表类型', dataIndex: 'reportType', width: 180 },
    { title: '生成时间', dataIndex: 'generateTime', width: 150 },
    { title: '销售总额', dataIndex: 'totalSalesAmount', width: 150 },
    { title: '销售数量', dataIndex: 'totalSalesQuantity', width: 120 },
    { title: '平均单价', dataIndex: 'averageUnitPrice', width: 120 },
    { title: '利润额', dataIndex: 'profitAmount', width: 120 },
    { title: '利润率', dataIndex: 'profitRate', width: 100, ellipsis: true },
    { title: '客户数量', dataIndex: 'customerCount', width: 100 },
    { title: '新客户数量', dataIndex: 'newCustomerCount', width: 100 },
    { title: '重购客户数量', dataIndex: 'repeatPurchaseCustomerCount', width: 120 },
    { title: '销售区域', dataIndex: 'salesRegion', width: 180, ellipsis: true },
    { title: '销售负责人', dataIndex: 'salesResponsiblePerson', width: 150 },
    { title: '主要客户名称', dataIndex: 'mainCustomerName', width: 200 },
    { title: '主要客户联系方式', dataIndex: 'mainCustomerContact', width: 150 },
    { title: '主要客户所属公司', dataIndex: 'mainCustomerCompany', width: 200, ellipsis: true },
    { title: '主要客户行业', dataIndex: 'mainCustomerIndustry', width: 120 },
    { title: '主要客户规模', dataIndex: 'mainCustomerScale', width: 140, render: (value) => dic['customer.scale'][value] ?? '' },
    { title: '主要客户状态', dataIndex: 'mainCustomerStatus', width: 140, render: (value) => dic['customer.status'][value] ?? '' },
    { title: '主要客户来源', dataIndex: 'mainCustomerSource', width: 140, render: (value) => dic['customer.source'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 120 },
    { title: '报表ID', dataIndex: 'reportId', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }
];
