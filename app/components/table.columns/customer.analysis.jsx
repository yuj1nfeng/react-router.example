
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '客户名称', dataIndex: 'customerName', width: 200 },
    { title: '客户联系方式', dataIndex: 'customerContact', width: 150 },
    { title: '客户所属公司', dataIndex: 'customerCompany', width: 200, ellipsis: true },
    { title: '客户行业', dataIndex: 'customerIndustry', width: 120 },
    { title: '客户规模', dataIndex: 'customerScale', width: 100, render: (value) => dic['customer.scale'][value] ?? '' },
    { title: '客户状态', dataIndex: 'customerStatus', width: 100, render: (value) => dic['customer.status'][value] ?? '' },
    { title: '客户来源', dataIndex: 'customerSource', width: 120, render: (value) => dic['customer.source'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },
    { title: '客户 ID', dataIndex: 'customerId', hidden: true },
    { title: '客户地址', dataIndex: 'customerAddress', hidden: true },
    { title: '客户邮箱', dataIndex: 'customerEmail', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true },
    { title: '跟进次数', dataIndex: 'followUpCount', width: 100 },
    { title: '预计成交金额', dataIndex: 'expectedDealAmount', width: 150 },
    { title: '成交概率', dataIndex: 'dealProbability', width: 100 }

];
