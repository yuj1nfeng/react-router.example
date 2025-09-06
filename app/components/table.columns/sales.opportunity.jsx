
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '客户名称', dataIndex: 'customerName', width: 200 },
    { title: '客户联系方式', dataIndex: 'customerContact', width: 150 },
    { title: '客户所属公司', dataIndex: 'customerCompany', width: 200, ellipsis: true },
    { title: '客户行业', dataIndex: 'customerIndustry', width: 120 },
    { title: '客户规模', dataIndex: 'customerScale', width: 100, render: (value) => dic['customer.scale'][value] ?? '' },
    { title: '销售机会来源', dataIndex: 'opportunitySource', width: 120, render: (value) => dic['sales.opportunity.source'][value] ?? '' },
    { title: '预计成交金额', dataIndex: 'expectedAmount', width: 120 },
    { title: '成交概率', dataIndex: 'probability', width: 100 },
    { title: '销售阶段', dataIndex: 'salesStage', width: 120, render: (value) => dic['sales.stage'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson', width: 120 },

    { title: '销售机会 ID', dataIndex: 'opportunityId', hidden: true },
    { title: '创建时间', dataIndex: 'createTime', hidden: true },
    { title: '更新时间', dataIndex: 'updateTime', hidden: true },
    { title: '预计成交时间', dataIndex: 'expectedCloseTime', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
