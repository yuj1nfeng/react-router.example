
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [

    { title: '供应商名称', dataIndex: 'name', width: 240, ellipsis: true },
    { title: '简称', dataIndex: 'shortName', width: 120 },
    { title: '供应商等级', dataIndex: 'level', width: 100, render: (value) => dic['supplier.level'][value] ?? '' },
    { title: '状态', dataIndex: 'status', width: 100, render: (value) => dic['supplier.status'][value] ?? '' },
    { title: '企业性质', dataIndex: 'nature', width: 100, render: (value) => dic['supplier.nature'][value] ?? '' },
    { title: '企业规模', dataIndex: 'scale', width: 100, render: (value) => dic['supplier.scale'][value] ?? '' },
    { title: '法人代表', dataIndex: 'legalPerson', width: 100 },
    { title: '注册日期', dataIndex: 'registerDate', width: 200, render: (value) => dayjs(value).format('YYYY-MM-DD') ?? '' },
    { title: '注册资本(万元)', dataIndex: 'registerCapital', width: 200 },
    { title: '注册地址', dataIndex: 'registerAddress', hidden: true },
    { title: '经营范围', dataIndex: 'businessScope', hidden: true },
    { title: '公司网站', dataIndex: 'website', hidden: true },
    //   联系人信息
    { group: '联系人信息', title: '联系人', dataIndex: 'contactName', hidden: true },
    { group: '联系人信息', title: '职位', dataIndex: 'contactPosition', hidden: true },
    { group: '联系人信息', title: '联系电话', dataIndex: 'contactPhone', hidden: true },
    { group: '联系人信息', title: '联系邮箱', dataIndex: 'contactEmail', hidden: true },
    { group: '联系人信息', title: '办公地址', dataIndex: 'officeAddress', hidden: true },
    //   财务信息
    { group: '财务信息', title: '税号', dataIndex: 'taxId', hidden: true },
    { group: '财务信息', title: '开户银行', dataIndex: 'bankName', hidden: true },
    { group: '财务信息', title: '开户支行', dataIndex: 'bankBranch', hidden: true },
    { group: '财务信息', title: '银行账号', dataIndex: 'bankAccount', hidden: true },
    { group: '财务信息', title: '结算币种', dataIndex: 'currency', hidden: true, render: (value) => dic['currency'][value] ?? '' },
    { group: '财务信息', title: '付款方式', dataIndex: 'paymentMethod', hidden: true, render: (value) => dic['payment.method'][value] ?? '' },
    { group: '财务信息', title: '付款条件', dataIndex: 'paymentTerm', hidden: true, render: (value) => dic['supplier.payment.term'][value] ?? '' },
    { group: '财务信息', title: '结算周期', dataIndex: 'settlementCycle', hidden: true, render: (value) => dic['settlement.cycle'][value] ?? '' },
    { group: '财务信息', title: '信用额度', dataIndex: 'creditLimit', hidden: true },
    // 业务信息
    { group: '业务信息', title: '业务类型', dataIndex: 'businessType', hidden: true, render: (value) => dic['supplier.business.type'][value] ?? '' },
    { group: '业务信息', title: '行业类型', dataIndex: 'industryType', hidden: true, render: (value) => dic['supplier.industry.type'][value] ?? '' },
    { group: '业务信息', title: '合作方式', dataIndex: 'cooperation', hidden: true, render: (value) => dic['supplier.cooperation.mode'][value] ?? '' },
    { group: '业务信息', title: '合作期限', dataIndex: 'cooperationTerm', hidden: true, render: (value) => dic['supplier.cooperation.term'][value] ?? '' },
    { group: '业务信息', title: '标签', dataIndex: 'tags', hidden: true },

    { title: '备注', dataIndex: 'remark', hidden: true }
];
