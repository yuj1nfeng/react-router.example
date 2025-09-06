
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '线索名称', dataIndex: 'leadName', width: 200 },
    { title: '线索来源', dataIndex: 'leadSource', width: 150, render: (value) => dic['lead.source'][value?.trim()] ?? '' },
    { title: '线索状态', dataIndex: 'leadStatus', width: 100, render: (value) => dic['lead.status'][value?.trim()] ?? '' },
    { title: '潜在客户姓名', dataIndex: 'potentialCustomerName', width: 150 },
    { title: '潜在客户联系方式', dataIndex: 'potentialCustomerContact', width: 150 },
    { title: '潜在客户所属公司', dataIndex: 'potentialCustomerCompany', width: 200, ellipsis: true },
    { title: '潜在客户行业', dataIndex: 'potentialCustomerIndustry', width: 120 },
    { title: '潜在客户规模', dataIndex: 'potentialCustomerScale', render: (value) => dic['customer.scale'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '线索 ID', dataIndex: 'leadId', hidden: true },
    { title: '潜在客户地址', dataIndex: 'potentialCustomerAddress', hidden: true },
    { title: '潜在客户邮箱', dataIndex: 'potentialCustomerEmail', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
