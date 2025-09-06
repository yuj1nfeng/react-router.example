export default {
  // 系统用户状态
  'user.status': { normal: '正常', frozen: '冻结', cancelled: '注销' },
  // 系统角色状态
  'role.status': { enabled: '启用', disabled: '禁用' },
  // 系统角色数据权限
  'role.data.scope': { dept: '本部门', owner: '本人', all: '全部' },
  // 客户规模
  'customer.scale': { small: '小型', medium: '中型', large: '大型' },
  // 客户状态
  'customer.status': { potential: '潜在客户', intention: '意向客户', deal: '成交客户', lost: '流失' },
  // 客户来源
  'customer.source': {
    onlineAdvertising: '线上广告',
    offlineActivity: '线下活动',
    oldCustomerReferral: '老客户推荐',
    searchEngine: '搜索引擎'
  },
  // 跟进方式
  'followup.method': {
    phoneCommunication: '电话沟通',
    emailExchange: '邮件往来',
    faceToFaceMeeting: '面对面会议',
    onlineChat: '线上聊天'
  },
  // 销售阶段
  'sales.stage': {
    initialContact: '初步接触',
    needsAnalysis: '需求分析',
    solutionPresentation: '方案演示',
    negotiation: '谈判',
    deal: '成交'
  },
  // 销售机会来源
  'sales.opportunity.source': {
    online_ad: '线上广告',
    offline_event: '线下活动',
    customer_referral: '客户推荐',
    search_engine: '搜索引擎'
  },
  // 销售报表类型
  'sales.report.type': {
    salesPerformanceReport: '销售业绩报表',
    customerAnalysisReport: '客户分析报表',
    salesTrendReport: '销售趋势报表',
    salesRegionReport: '销售区域报表'
  },
  // 销售团队状态
  'sales.team.status': { active: '活跃', paused: '暂停', dissolved: '解散' },
  // 线索来源
  'lead.source': {
    officialWebsiteRegistration: '官网注册',
    socialMedia: '社交媒体',
    offlineActivity: '线下活动',
    customerReferral: '客户推荐',
    partner: '合作伙伴'
  },
  // 线索状态
  'lead.status': { newLead: '新线索', inFollowUp: '跟进中', converted: '已转化', abandoned: '已放弃' },
  // 流程状态
  'process.status': {
    notStarted: '未启动',
    inProgress: '进行中',
    paused: '已暂停',
    completed: '已完成',
    cancelled: '已取消'
  },
  // 产品状态
  'product.status': { onSale: '在售', takenOffShelf: '下架', discontinued: '停售' },
  // 订单状态
  'order.status': {
    pendingPayment: '待付款',
    paid: '已付款',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消'
  },
  // 支付方式
  'payment.method': {
    bankTransfer: '银行转账',
    check: '支票',
    commercialBill: '商业汇票',
    telegraphicTransfer: '电汇',
    letterOfCredit: '信用证',
    cash: '现金',
    thirdPartyPayment: '第三方支付'
  },
  // 付款状态
  'payment.status': { pending: '待付款', paid: '已付款', overdue: '逾期未付款' },
  // 收款状态
  'receipt.status': { pending: '待收款', received: '已收款', overdue: '逾期未收款' },
  // 收款业务类型
  'receipt.business.type': {
    sales: '销售',
    purchase: '采购',
    inventory: '库存',
    expense: '费用',
    revenue: '收入',
    transfer: '调拨',
    adjustment: '调整',
    other: '其他'
  },
  // 发票状态
  'invoice.status': { draft: '草稿', submitted: '已提交', approved: '已审批', rejected: '已驳回', paid: '已付款' },
  // 币种
  'currency': {
    CNY: '人民币',
    USD: '美元',
    EUR: '欧元',
    GBP: '英镑',
    JPY: '日元',
    HKD: '港元',
    AUD: '澳元',
    CAD: '加元',
    CHF: '瑞士法郎',
    KRW: '韩元'
  },
  // 发货状态
  'delivery.status': {
    pendingDelivery: '待发货',
    inTransit: '运输中',
    delivered: '已送达',
    deliveryException: '配送异常',
    cancelled: '已取消'
  },
  // 仓库类型
  'warehouse.type': {
    generalWarehouse: '普通仓库',
    constantTemperatureWarehouse: '恒温仓库',
    refrigeratedWarehouse: '冷藏仓库',
    dangerousGoodsWarehouse: '危险品仓库'
  },
  // 仓库状态
  'warehouse.status': { enabled: '启用', disabled: '停用' },
  // 库存流水类型
  'inventory.flow.type': {
    purchaseInbound: '采购入库',
    productionOutbound: '生产出库',
    salesOutbound: '销售出库',
    returnInbound: '退货入库',
    transferInbound: '调拨入库',
    transferOutbound: '调拨出库',
    otherInbound: '其他入库',
    otherOutbound: '其他出库'
  },
  // 库存预警状态
  'inventory.warning.status': { normal: '正常', warning: '预警', emergency: '紧急' },
  // 库存预警通知状态
  'inventory.warning.notify': { disabled: '禁用', enabled: '启用' },

  // 库存预警通知方式
  'inventory.warning.method': {
    email: '邮件通知',
    sms: '短信通知',
    systemMessage: '系统消息',
    appNotification: '应用通知',
    wechat: '微信',
    weibo: '微博',
    qq: 'QQ'
  },
  // 计量单位
  'unit': {
    individual: '个',
    piece: '件',
    box: '箱',
    ton: '吨',
    liter: '升',
    kg: '千克',
    g: '克',
    jin: '斤',
    ml: '毫升',
    l: '升'
  },
  // 入库类型
  'inbound.type': {
    purchaseInbound: '采购入库',
    returnInbound: '退货入库',
    transferInbound: '调拨入库',
    otherInbound: '其他入库'
  },
  // 出库类型
  'outbound.type': {
    salesOutbound: '销售出库',
    returnOutbound: '退货出库',
    transferOutbound: '调拨出库',
    otherOutbound: '其他出库'
  },
  // 盘点类型
  'inventory.count.type': {
    regularInventoryCount: '定期盘点',
    temporaryInventoryCount: '临时盘点',
    fullInventoryCount: '全面盘点',
    partialInventoryCount: '局部盘点'
  },
  // 处理状态
  'processing.status': { unprocessed: '未处理', processing: '处理中', processed: '已处理' },
  // 调拨状态
  'stock.transfer.status': {
    draft: '草稿',
    approved: '已审核',
    transferring: '调拨中',
    completed: '已完成',
    cancelled: '已作废'
  },
  // 调拨单位
  'transfer.unit': {
    individual: '个',
    piece: '件',
    box: '箱',
    ton: '吨',
    liter: '升',
    kg: '千克',
    g: '克',
    jin: '斤',
    ml: '毫升',
    l: '升'
  },
  // 调拨原因
  'stock.transfer.reason': {
    inventoryShortage: '库存不足',
    transferDemand: '调拨需求',
    emergencySupport: '紧急支援',
    other: '其他'
  },
  // 市场营销活动类型
  'marketing.activity.type': {
    productLaunchEvent: ' 产品发布会活动 ',
    socialMediaCampaign: ' 社交媒体营销活动 ',
    emailMarketing: ' 电子邮件营销活动 ',
    influencerPartnership: ' 网红合作营销活动 ',
    discountPromotion: ' 折扣促销活动 ',
    loyaltyProgram: ' 会员忠诚度计划活动 ',
    exhibitionAndFair: ' 展会和博览会活动 ',
    contentMarketing: ' 内容营销活动（如博客、视频等）',
    publicRelationsCampaign: ' 公关营销活动 ',
    directMailMarketing: ' 直邮营销活动 ',
    eventSponsorship: ' 活动赞助营销活动 ',
    samplingAndTrial: ' 样品试用营销活动 ',
    flashSale: ' 限时抢购营销活动 ',
    communityEngagement: ' 社区参与营销活动（如线下讲座、线上社群互动等）'
  },
  // 营销活动状态
  'marketing.activity.status': {
    draft: '草稿',
    scheduled: '已安排',
    inProgress: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  },
  // 营销渠道
  'marketing.channel': {
    officialWebsite: '官方网站',
    socialMedia: '社交媒体',
    emailMarketing: '电子邮件营销',
    directMailMarketing: '直邮营销',
    eventSponsorship: '活动赞助营销',
    directSales: '直接销售',
    other: '其他'
  },
  // 营销流程状态
  'marketing.process.status': {
    draft: '草稿',
    scheduled: '已安排',
    inProgress: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  },
  // 资产类别
  'asset.category': { fixedAssets: '固定资产', intangibleAssets: '无形资产', longTermPrepaidExpenses: '长期待摊费用' },
  // 折旧方法
  'depreciation.method': {
    straightLineMethod: '直线法',
    doubleDecliningBalanceMethod: '双倍余额递减法',
    sumOfYearsDigitsMethod: '年数总和法'
  },
  // 资产状态
  'asset.status': { normalUse: '正常使用', idle: '闲置', scrap: '报废', damaged: '损坏' },
  // 出勤状态
  'attendance.status': { present: '出勤', absent: '缺勤', late: '迟到', earlyLeave: '早退' },
  // 请假类型
  'leave.type': {
    sickLeave: '病假',
    personalLeave: '事假',
    annualLeave: '年假',
    marriageLeave: '婚假',
    maternityLeave: '产假',
    paternityLeave: '陪产假',
    bereavementLeave: '丧假'
  },
  // 审批状态
  'leave.approval.status': {
    notSubmitted: '未提交',
    pendingApproval: '待审批',
    approved: '审批通过',
    rejected: '审批驳回'
  },
  // 审批状态
  'approval.status': { notSubmitted: '未提交', pendingApproval: '待审批', approved: '审批通过', rejected: '审批驳回' },
  // 物流公司
  'logistics.company': {
    sf: '顺丰速运',
    zt: '中通快递',
    ys: '圆通快递',
    yt: '韵达快递',
    tt: '天天快递',
    st: '申通快递',
    ht: '百世快递',
    jd: '京东快递',
    yb: '邮政快递'
  },
  // gender
  'gender': { male: '男', female: '女', other: '其他' },
  // 财务凭证业务类型
  'financial.voucher.business.type': {
    purchase: '采购',
    sales: '销售',
    inventory: '库存',
    expense: '费用',
    revenue: '收入',
    transfer: '调拨',
    adjustment: '调整',
    other: '其他'
  },
  // 财务凭证状态
  'financial.voucher.status': {
    draft: '草稿',
    submitted: '已提交',
    approved: '已审批',
    rejected: '已驳回',
    void: '已作废'
  },
  // 财务凭证类型
  'financial.voucher.type': { receipt: '收款', payment: '付款', transfer: '转账' },
  // 结算周期
  'settlement.cycle': { monthly: '每月', quarterly: '每季度', biannually: '每半年', annually: '每年' },
  // 订单来源
  'order.source': { online: '线上', offline: '线下', store: '门店' },
  // 采购订单状态
  'purchase.order.status': {
    draft: '草稿',
    submitted: '已提交',
    approved: '已审批',
    rejected: '已驳回',
    completed: '已完成',
    cancelled: '已取消'
  },
  // 采购订单:运输方式
  'purchase.order.transportation.mode': { express: '快递', standard: '标准', local: '自提' },

  // 供应商等级
  'supplier.level': { A: 'A', B: 'B', C: 'C', D: 'D' },
  // 供应商状态
  'supplier.status': { active: '正常', inactive: '禁用', suspended: '暂停' },

  // 供应商类型
  'supplier.type': { local: '本地', foreign: '国外' },
  // 供应商资质
  'supplier.qualification': { certified: '已认证', notCertified: '未认证' },
  // 供应商结算方式
  'supplier.settlement.mode': { cash: '现结', advance: '预付' },

  // 供应商付款方式
  'supplier.payment.mode': { cash: '现金', bankTransfer: '银行转账', creditCard: '信用卡' },
  // 供应商付款周期
  'supplier.payment.cycle': { daily: '每天', weekly: '每周', monthly: '每月' },
  // 供应商发票状态
  'supplier.invoice.status': {
    draft: '草稿',
    submitted: '已提交',
    approved: '已审批',
    rejected: '已驳回',
    paid: '已付款'
  },
  // 供应商发票日期
  'supplier.invoice.date': { issue: '开票日期', due: '到期日期' },
  // 供应商性质
  'supplier.nature': { stateOwned: '国有', privateOwned: '民营', jointVenture: '合资', foreignOwned: '外资' },
  // 企业规模
  'supplier.scale': { small: '小型', medium: '中型', large: '大型' },
  // 供应商付款条件
  'supplier.payment.term': { immediatePayment: '现付', net30: '30天内', net60: '60天内', net90: '90天内' },
  // 供应商业务类型
  'supplier.business.type': {
    directPurchase: '直接采购',
    indirectPurchase: '间接采购',
    sales: '销售',
    distribution: '分销',
    afterSalesService: '售后服务'
  },
  // 供应商行业类型
  'supplier.industry.type': {
    manufacturing: '制造业',
    retail: '零售',
    service: '服务业',
    technology: '科技',
    agriculture: '农业'
  },
  // 供应商合作方式
  'supplier.cooperation.mode': { direct: '直接合作', indirect: '间接合作', joint: '联合合作' },
  // 供应商合作期限
  'supplier.cooperation.term': { shortTerm: '短期合作', mediumTerm: '中期合作', longTerm: '长期合作' },
 
};
