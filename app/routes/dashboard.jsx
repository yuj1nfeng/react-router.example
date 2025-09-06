import React from 'react';
import lodash from 'lodash';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import { Line, Column, Pie, Radar, Gauge, Heatmap } from '@ant-design/plots';
import Mock from 'mockjs';
const { Title, Text } = ui.Typography;
const { RangePicker } = ui.DatePicker;

// 使用 Mock.js 生成销售数据
const salesData = Mock.mock({
    'list|12': [
        {
            'month|+1': ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            'sales|30000-100000': 1,
            'profit|10000-50000': 1,
            'cost|20000-80000': 1
        }
    ]
}).list;

// 使用 Mock.js 生成产品销售占比数据
const productData = Mock.mock({
    'list|22': [
        {
            type: '@ctitle(2,4)',
            'value|10-40': 1,
            'sales|10000-50000': 1,
            'growth|0-20': 1
        }
    ]
}).list;

// 使用 Mock.js 生成最近订单数据
const recentOrders = Mock.mock({
    'list|7': [
        {
            id: 'ORD-@date("yyyyMMdd")-@natural(1000,9999)',
            customer: '@cname',
            'amount|1000-10000': 1,
            'status|1': ['已完成', '处理中', '已发货', '待付款', '已取消'],
            date: '@date("yyyy-MM-dd")',
            'products|1-5': [
                {
                    name: '@ctitle(3,8)',
                    'quantity|1-10': 1,
                    'price|100-1000': 1
                }
            ]
        }
    ]
}).list;

// 使用 Mock.js 生成任务列表数据
const taskList = Mock.mock({
    'list|10': [
        {
            title: '@ctitle(4,10)',
            'status|1': ['进行中', '待处理', '已完成', '已延期'],
            'priority|1': ['高', '中', '低'],
            deadline: '@date("yyyy-MM-dd")',
            assignee: '@cname',
            'progress|0-100': 1
        }
    ]
}).list;

// 使用 Mock.js 生成客户地区分布数据
const customerRegions = Mock.mock({
    'list|100': [
        {
            region: '@province',
            'value|10-50': 1,
            'customers|100-1000': 1,
            'sales|10000-100000': 1
        }
    ]
}).list;

// 使用 Mock.js 生成员工绩效数据
const employeePerformance = Mock.mock({
    'list|30': [
        {
            name: '@cname',
            'sales|60-100': 1,
            'service|60-100': 1,
            'efficiency|60-100': 1,
            'teamwork|60-100': 1,
            'innovation|60-100': 1,
            'total|300-500': 1,
            'rank|1-8': 1
        }
    ]
}).list;

// 使用 Mock.js 生成销售目标数据
const salesTarget = Mock.mock({
    'percent|0.5-1': 1,
    'target|100000-500000': 1,
    'current|50000-450000': 1,
    range: {
        color: ['#30BF78', '#FAAD14', '#F4664A']
    }
});

// 使用 Mock.js 生成每日销售热力图数据
const dailySalesHeatmap = Mock.mock({
    'list|122': [
        {
            'week|1': ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            hour: '@time("HH:mm")',
            'value|500-3000': 1,
            'orders|5-50': 1,
            'customers|3-30': 1
        }
    ]
}).list;

// 使用 Mock.js 生成库存数据
const inventoryData = Mock.mock({
    'list|22': [
        {
            category: '@ctitle(2,4)',
            'total|1000-10000': 1,
            'available|500-8000': 1,
            'warning|100-500': 1,
            'status|1': ['充足', '正常', '预警', '缺货']
        }
    ]
}).list;

// 使用 Mock.js 生成客户满意度数据
const customerSatisfaction = Mock.mock({
    'list|6': [
        {
            'month|+1': ['1月', '2月', '3月', '4月', '5月', '6月'],
            'satisfaction|80-100': 1,
            'complaints|0-20': 1,
            'responseTime|0.5-2': 1
        }
    ]
}).list;

export default function Dashboard() {
    const [isFullscreen, setIsFullscreen] = React.useState(false);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    // 销售趋势图配置
    const salesConfig = {
        data: salesData,
        xField: 'month',
        yField: 'sales',
        point: {
            size: 5,
            shape: 'diamond'
        },
        label: {
            style: {
                fill: '#aaa'
            }
        },
        smooth: true,
        color: '#1890ff'
    };

    // 产品销售占比图配置
    const pieConfig = {
        data: productData,
        angleField: 'value',
        colorField: 'type',
        radius: 0.8,
        label: {
            type: 'outer',
            content: '{name} {percentage}'
        },
        interactions: [{ type: 'pie-legend-active' }, { type: 'element-active' }]
    };

    // 客户地区分布图配置
    const columnConfig = {
        data: customerRegions,
        xField: 'region',
        yField: 'value',
        label: {
            position: 'middle',
            style: {
                fill: '#FFFFFF',
                opacity: 0.6
            }
        },
        color: '#1890ff'
    };

    // 订单表格列配置
    const orderColumns = [
        { title: '订单编号', dataIndex: 'id', key: 'id' },
        { title: '客户', dataIndex: 'customer', key: 'customer' },
        {
            title: '金额',
            dataIndex: 'amount',
            key: 'amount',
            render: text => `¥${text.toLocaleString()}`
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: status => {
                let color = '';
                if (status === '已完成') color = 'green';
                else if (status === '处理中' || status === '已发货') color = 'blue';
                else if (status === '待付款') color = 'orange';
                return <span style={{ color }}>{status}</span>;
            }
        },
        { title: '日期', dataIndex: 'date', key: 'date' }
    ];

    // 员工绩效雷达图配置
    const radarConfig = {
        data: employeePerformance.map(item => ({
            name: item.name,
            value: [
                { item: '销售', score: item.sales },
                { item: '服务', score: item.service },
                { item: '效率', score: item.efficiency },
                { item: '团队', score: item.teamwork },
                { item: '创新', score: item.innovation }
            ]
        })),
        xField: 'item',
        yField: 'score',
        seriesField: 'name',
        meta: {
            score: {
                alias: '分数',
                min: 0,
                max: 100
            }
        },
        xAxis: {
            line: null,
            tickLine: null
        },
        yAxis: {
            label: false,
            grid: {
                alternateColor: 'rgba(0, 0, 0, 0.04)'
            }
        },
        point: {
            size: 2
        },
        area: {
            style: {
                fillOpacity: 0.3
            }
        }
    };

    // 销售目标仪表盘配置
    const gaugeConfig = {
        percent: salesTarget.percent,
        range: salesTarget.range,
        indicator: {
            pointer: {
                style: {
                    stroke: '#D0D0D0'
                }
            },
            pin: {
                style: {
                    stroke: '#D0D0D0'
                }
            }
        },
        axis: {
            label: {
                formatter: v => Number(v) * 100
            },
            subTickLine: {
                count: 3
            }
        },
        statistic: {
            content: {
                formatter: ({ percent }) => `完成度\n${percent * 100}%`,
                style: {
                    fontSize: '24px',
                    lineHeight: '36px'
                }
            }
        }
    };

    // 销售热力图配置
    const heatmapConfig = {
        data: dailySalesHeatmap,
        xField: 'hour',
        yField: 'week',
        colorField: 'value',
        color: ['#174c83', '#7eb6d4', '#efefeb', '#efa044', '#d37245'],
        legend: {
            position: 'bottom'
        }
    };

    // 新增库存柱状图配置
    const inventoryConfig = {
        data: inventoryData,
        xField: 'category',
        yField: 'total',
        seriesField: 'status',
        isStack: true,
        label: {
            position: 'middle'
        },
        color: ['#30BF78', '#1890ff', '#FAAD14', '#F4664A']
    };

    // 新增客户满意度折线图配置
    const satisfactionConfig = {
        data: customerSatisfaction,
        xField: 'month',
        yField: 'satisfaction',
        point: {
            size: 5,
            shape: 'diamond'
        },
        label: {
            style: {
                fill: '#aaa'
            }
        },
        smooth: true,
        color: '#1890ff'
    };

    return (
        <div style={{ width: '100%', height: 'calc(100vh - 120px)', padding: 12, borderRadius: 0, boxShadow: 'none', display: 'flex', flexDirection: 'column', overflowY: 'scroll' }}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={4} style={{ margin: 0 }}>
                    仪表盘
                </Title>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <RangePicker />
                    <ui.Button type="text" icon={isFullscreen ? <icon.FullscreenExitOutlined /> : <icon.FullscreenOutlined />} onClick={toggleFullscreen} style={{ fontSize: '16px' }} />
                </div>
            </div>

            {/* 统计卡片 */}
            <ui.Row gutter={[16, 16]}>
                <ui.Col xs={24} sm={12} md={6}>
                    <ui.Card>
                        <ui.Statistic title="今日销售额" value={28600} precision={2} valueStyle={{ color: '#3f8600' }} prefix="¥" suffix={<icon.ArrowUpOutlined />} />
                        <div style={{ marginTop: 8 }}>
                            <Text type="secondary">较昨日: +15.2%</Text>
                        </div>
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} sm={12} md={6}>
                    <ui.Card>
                        <ui.Statistic title="新增客户" value={12} valueStyle={{ color: '#3f8600' }} prefix={<icon.UserOutlined />} suffix={<icon.ArrowUpOutlined />} />
                        <div style={{ marginTop: 8 }}>
                            <Text type="secondary">较昨日: +33.3%</Text>
                        </div>
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} sm={12} md={6}>
                    <ui.Card>
                        <ui.Statistic title="新增订单" value={18} valueStyle={{ color: '#3f8600' }} prefix={<icon.ShoppingCartOutlined />} suffix={<icon.ArrowUpOutlined />} />
                        <div style={{ marginTop: 8 }}>
                            <Text type="secondary">较昨日: +20.0%</Text>
                        </div>
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} sm={12} md={6}>
                    <ui.Card>
                        <ui.Statistic title="退款金额" value={1280} precision={2} valueStyle={{ color: '#cf1322' }} prefix="¥" suffix={<icon.ArrowDownOutlined />} />
                        <div style={{ marginTop: 8 }}>
                            <Text type="secondary">较昨日: -10.8%</Text>
                        </div>
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            {/* 新增图表区域 */}
            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="员工绩效分析" extra={<icon.RadarChartOutlined />}>
                        <Radar {...radarConfig} />
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="销售目标完成度" extra={<icon.DashboardOutlined />}>
                        <Gauge {...gaugeConfig} />
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col span={24}>
                    <ui.Card title="销售时段热力图" extra={<icon.HeatMapOutlined />}>
                        <Heatmap {...heatmapConfig} />
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            {/* 优化现有图表样式 */}
            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col xs={24} md={16}>
                    <ui.Card title="销售趋势" extra={<icon.LineChartOutlined />}>
                        <Line {...salesConfig} />
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} md={8}>
                    <ui.Card title="产品销售占比" extra={<icon.PieChartOutlined />}>
                        <Pie {...pieConfig} />
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            {/* 订单和任务 */}
            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col xs={24} md={16}>
                    <ui.Card title="最近订单" extra={<a href="#">查看全部</a>}>
                        <ui.Table dataSource={recentOrders} columns={orderColumns} pagination={false} rowKey="id" size="small" />
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} md={8}>
                    <ui.Card title="待办任务" extra={<a href="#">添加任务</a>}>
                        <ui.List
                            size="small"
                            dataSource={taskList}
                            renderItem={item => (
                                <ui.List.Item>
                                    <div style={{ width: '100%' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Text strong>{item.title}</Text>
                                            <Text
                                                style={{
                                                    color: item.priority === '高' ? '#cf1322' : item.priority === '中' ? '#faad14' : '#52c41a'
                                                }}>
                                                {item.priority}
                                            </Text>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                                            <Text type="secondary">截止: {item.deadline}</Text>
                                            <Text
                                                style={{
                                                    color: item.status === '已完成' ? '#52c41a' : item.status === '进行中' ? '#1890ff' : '#faad14'
                                                }}>
                                                {item.status}
                                            </Text>
                                        </div>
                                    </div>
                                </ui.List.Item>
                            )}
                        />
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            {/* 客户分析 */}
            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="客户地区分布">
                        <Column {...columnConfig} />
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="业绩完成情况">
                        <div style={{ padding: '20px 0' }}>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                                <Text style={{ width: 100 }}>销售目标:</Text>
                                <ui.Progress percent={85} status="active" />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                                <Text style={{ width: 100 }}>新客户目标:</Text>
                                <ui.Progress percent={68} status="active" />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                                <Text style={{ width: 100 }}>回款目标:</Text>
                                <ui.Progress percent={92} status="active" />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <Text style={{ width: 100 }}>成本控制:</Text>
                                <ui.Progress percent={76} status="active" />
                            </div>
                        </div>
                    </ui.Card>
                </ui.Col>
            </ui.Row>

            {/* 新增库存和满意度图表 */}
            <ui.Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="库存状态" extra={<icon.BarChartOutlined />}>
                        <Column {...inventoryConfig} />
                    </ui.Card>
                </ui.Col>
                <ui.Col xs={24} md={12}>
                    <ui.Card title="客户满意度趋势" extra={<icon.LineChartOutlined />}>
                        <Line {...satisfactionConfig} />
                    </ui.Card>
                </ui.Col>
            </ui.Row>
        </div>
    );
}
