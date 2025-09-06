
import * as rr from "react-router";
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import React from 'react';
// import zhCn from 'antd/es/locale/zh_CN';
import '#app/styles/layout.less';
const theme = 'light';

export default function () {
    const [collapsed, setCollapsed] = React.useState(false);

    const navigate = rr.useNavigate();
    const { token } = ui.theme.useToken();
    // 处理退出登录
    const handleLogout = () => {
        // 这里可以添加清除用户信息的逻辑
        navigate('/login');
    };

    // 用户下拉菜单
    const userMenu = [{ key: '1', label: '个人中心', icon: <icon.UserOutlined /> }, { key: '2', label: '系统设置', icon: <icon.SettingOutlined /> }, { type: 'divider' }, { key: '3', label: '退出登录', icon: <icon.LogoutOutlined />, onClick: handleLogout }];

    // 系统菜单
    const menuItems = [
        { key: '0', icon: <icon.EyeOutlined />, label: <rr.NavLink to='/template'>模板</rr.NavLink> },
        { key: '1', icon: <icon.DashboardOutlined />, label: <rr.NavLink to='/dashboard'>仪表盘</rr.NavLink> },
        {
            key: '2',
            icon: <icon.PhoneOutlined />,
            label: <span>销售管理</span>,
            children: [
                { key: '2-1', label: <rr.NavLink to='/crm/customer'>客户列表</rr.NavLink> },
                { key: '2-2', label: <rr.NavLink to='/crm/customer-followup'>客户跟进</rr.NavLink> },
                { key: '2-3', label: <rr.NavLink to='/crm/customer-analysis'>客户分析</rr.NavLink> },
                { key: '2-4', label: <rr.NavLink to='/crm/sales-opportunity'>销售机会</rr.NavLink> },
                { key: '2-5', label: <rr.NavLink to='/crm/sales-process'>销售流程</rr.NavLink> },
                { key: '2-6', label: <rr.NavLink to='/crm/sales-report'>销售报表</rr.NavLink> },
                { key: '2-7', label: <rr.NavLink to='/crm/sales-team'>销售团队</rr.NavLink> },
                { key: '2-9', label: <rr.NavLink to='/crm/sales-order'>销售订单</rr.NavLink> },
                { key: '2-10', label: <rr.NavLink to='/crm/sales-order-detail'>订单明细</rr.NavLink> },
                { key: '2-11', label: <rr.NavLink to='/crm/delivery'>发货管理</rr.NavLink> },
                { key: '2-12', label: <rr.NavLink to='/crm/delivery-detail'>发货明细</rr.NavLink> }
            ]
        },
        {
            key: '3',
            icon: <icon.WifiOutlined />,
            label: <span>市场营销</span>,
            children: [
                { key: '3-1', label: <rr.NavLink to='/mms/marketing-activity'>活动管理</rr.NavLink> },
                { key: '3-2', label: <rr.NavLink to='/mms/lead'>线索管理</rr.NavLink> },
                { key: '3-3', label: <rr.NavLink to='/mms/marketing-automation'>营销策略</rr.NavLink> }
            ]
        },
        {
            key: '4',
            icon: <icon.ShopOutlined />,
            label: <span>产品管理</span>,
            children: [
                { key: '4-1', label: <rr.NavLink to='/pm/product'>产品管理</rr.NavLink> },
                { key: '4-2', label: <rr.NavLink to='/pm/product-category'>产品分类</rr.NavLink> },
                { key: '4-3', label: <rr.NavLink to='/pm/product-category'>物料管理</rr.NavLink> }
            ]
        },
        {
            key: '5',
            icon: <icon.TableOutlined />,
            label: <span>仓库管理</span>,
            children: [
                { key: '5-1', label: <rr.NavLink to='/wms/warehouse'>仓库列表</rr.NavLink> },
                { key: '5-2', label: <rr.NavLink to='/wms/inventory'>库存管理</rr.NavLink> },
                { key: '5-3', label: <rr.NavLink to='/wms/inventory-flow'>库存流水</rr.NavLink> },
                { key: '5-4', label: <rr.NavLink to='/wms/inventory-count'>盘点管理</rr.NavLink> },
                { key: '5-5', label: <rr.NavLink to='/wms/stock-transfer'>调拨管理</rr.NavLink> },
                { key: '5-6', label: <rr.NavLink to='/wms/material'>物料库</rr.NavLink> }
            ]
        },
        {
            key: '6',
            icon: <icon.DollarOutlined />,
            label: <span>采购管理</span>,
            children: [
                { key: '6-1', label: <rr.NavLink to='/pms/supplier'>供应商</rr.NavLink> },
                { key: '6-2', label: <rr.NavLink to='/pms/purchase'>采购需求</rr.NavLink> },
                { key: '6-3', label: <rr.NavLink to='/pms/purchase-order'>采购订单</rr.NavLink> },
                { key: '6-4', label: <rr.NavLink to='/'>采购入库</rr.NavLink> }
            ]
        },
        {
            key: '8',
            icon: <icon.UsergroupAddOutlined />,
            label: <span>人力资源</span>,
            children: [
                { key: '8-1', label: <rr.NavLink to='/hrms/employee'>员工管理</rr.NavLink> },
                { key: '8-2', label: <rr.NavLink to='/hrms/attendance'>考勤管理</rr.NavLink> },
                { key: '8-3', label: <rr.NavLink to='/hrms/leave'>请假管理</rr.NavLink> },
                { key: '8-4', label: <rr.NavLink to='/hrms/salary'>薪酬管理</rr.NavLink> },
                { key: '8-5', label: <rr.NavLink to='/hrms/dept'>部门管理</rr.NavLink> }
            ]
        },
        {
            key: '9',
            icon: <icon.TransactionOutlined />,
            label: <span>财务系统</span>,
            children: [
                { key: '9-1', label: <rr.NavLink to='/fms/financial-voucher'>财务凭证</rr.NavLink> },
                { key: '9-2', label: <rr.NavLink to='/fms/voucher-entry'>凭证分录</rr.NavLink> },
                { key: '9-3', label: <rr.NavLink to='/fms/financial-ledger'>总账管理</rr.NavLink> },
                { key: '9-4', label: <rr.NavLink to='/fms/financial-detail'>明细账</rr.NavLink> },
                { key: '9-5', label: <rr.NavLink to='/fms/receipt'>应收</rr.NavLink> },
                { key: '9-6', label: <rr.NavLink to='/fms/payment'>应付</rr.NavLink> },
                { key: '9-7', label: <rr.NavLink to='/fms/asset'>资产管理</rr.NavLink> },
                { key: '9-8', label: <rr.NavLink to='/fms/asset-depreciation'>资产折旧</rr.NavLink> },
                { key: '9-9', label: <rr.NavLink to='/fms/asset-inventory'>资产盘点</rr.NavLink> }
            ]
        },
        {
            key: '10',
            icon: <icon.SettingOutlined />,
            label: <span>系统管理</span>,
            children: [
                { key: '10-1', label: <rr.NavLink to='/sys/user'>系统用户</rr.NavLink> },
                { key: '10-2', label: <rr.NavLink to='/sys/role'>系统角色</rr.NavLink> },
                { key: '10-3', label: <rr.NavLink to='/sys/dic'>数据字典</rr.NavLink> }
            ]
        },
        {
            key: '7',
            icon: <icon.SettingOutlined />,
            label: <span>生产管理</span>,
            children: [
                { key: '7-1', label: <rr.NavLink to='/'>生产计划</rr.NavLink> },
                { key: '7-2', label: <rr.NavLink to='/'>生产工单</rr.NavLink> },
                { key: '7-3', label: <rr.NavLink to='/'>生产任务</rr.NavLink> },
                { key: '7-4', label: <rr.NavLink to='/'>物料需求计划</rr.NavLink> }
            ]
        }
    ];

    return (
        <ui.Layout className='layout'>
            <ui.Layout.Sider trigger={null} collapsed={collapsed} theme={theme} className='sider'>
                <div className={`logo ${collapsed ? 'logo-collapsed' : 'logo-expanded'}`} style={{ color: token.colorPrimary }}>
                    <icon.AppstoreOutlined style={{ marginRight: collapsed ? 0 : 12 }} />
                    {!collapsed && <span>ERP系统</span>}
                </div>
                <ui.Menu mode='inline' multiple={false} defaultSelectedKeys={[]} defaultOpenKeys={collapsed ? [] : []} style={{ borderRight: 0 }} items={menuItems} />
            </ui.Layout.Sider>
            <ui.Layout>
                <ui.Layout.Header className='header'>
                    <div style={{ display: 'flex', alignItems: 'center' }}>{collapsed ? <icon.MenuUnfoldOutlined onClick={() => setCollapsed(false)} style={{ fontSize: '18px', cursor: 'pointer' }} /> : <icon.MenuFoldOutlined onClick={() => setCollapsed(true)} style={{ fontSize: '18px', cursor: 'pointer' }} />}</div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <ui.Badge count={5} size='small'>
                            <icon.BellOutlined style={{ fontSize: '18px', marginRight: 24, cursor: 'pointer' }} />
                        </ui.Badge>
                        <ui.Dropdown menu={{ items: userMenu }} placement='bottomRight'>
                            <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                                <ui.Avatar icon={<icon.UserOutlined />} style={{ marginRight: 8 }} />
                                <span>管理员</span>
                            </div>
                        </ui.Dropdown>
                    </div>
                </ui.Layout.Header>
                <ui.Layout.Content className='content'>
                    <ui.ConfigProvider locale={'zhCN'} >
                        <rr.Outlet />
                    </ui.ConfigProvider>
                </ui.Layout.Content>
            </ui.Layout>
        </ui.Layout>
    );
}
