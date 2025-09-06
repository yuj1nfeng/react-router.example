import React from 'react';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import copy from '#app/utils/copy.js';
import service from '#app/service';

// 审计字段
const auditFields = [
    { label: '创建时间', value: 'createTime' },
    { label: '创建人', value: 'createBy' },
    { label: '更新时间', value: 'updateTime' },
    { label: '更新人', value: 'updateBy' }
];
/**
 * 详情抽屉组件
 * @param {Object} props
 * @param {string} props.title - 抽屉标题
 * @param {string} props.apiPath - API路径
 * @param {string} props.id - 数据ID
 * @param {string} props.buttonText - 按钮文字
 * @param {Object} props.buttonProps - 按钮其他属性
 * @param {Object} props.drawerProps - 抽屉其他属性
 * @param {Array} props.sections - 详情区块配置
 * @param {Function} props.beforeLoad - 加载数据前的处理函数
 * @param {Function} props.afterLoad - 加载数据后的处理函数
 * @param {Function} props.renderCopy - 自定义复制按钮渲染函数
 * @param {boolean} props.autoGenerate - 是否自动生成详情配置
 * @param {Array} props.fields - 字段配置数组，格式：[{label: "字段标签", value: "字段名"}]
 */
export default function DetailDrawer({ title, apiPath, id, buttonText = '查看', buttonProps = {}, drawerProps = {}, sections = [], beforeLoad, afterLoad, renderCopy: customRenderCopy, autoGenerate = false, fields = [] }) {
    const [data, setData] = React.useState(null);
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [generatedSections, setGeneratedSections] = React.useState([]);

    // 自动生成详情配置
    const generateSections = (data) => {
        if (!data) return [];
        // 如果有fields配置，优先使用fields
        if (fields.length > 0) {
            // 基本信息
            const defaultGroup = {
                title: '基本信息',
                items: fields.filter((p) => !p.group || p.group == '基本信息').map((field) => ({ label: field.title, field: field.dataIndex, render: field.render, copyable: true }))
            };
            // 审计信息
            const auditGroup = {
                title: '审计信息',
                items: auditFields.map((field) => ({ label: field.label, field: field.value, copyable: true }))
            };
            // 其他分组信息
            const otherGroups = [];
            for (const groupName of new Set(fields.filter((p) => !!p.group && p.group != '基本信息').map((p) => p.group))) {
                const items = fields.filter((p) => p.group == groupName).map((field) => ({ label: field.title, field: field.dataIndex, render: field.render, copyable: true }));
                const group = { title: groupName, items: items };
                otherGroups.push(group);
            }
            return [defaultGroup, ...otherGroups, auditGroup];
        }

        // 如果没有fields配置，使用自动生成逻辑
        if (!autoGenerate) return [];

        // 默认分组
        const defaultGroup = { title: '基本信息', items: [] };

        // 初始化分组
        const groups = {};
        Object.keys(groups).forEach((key) => {
            groups[key] = { title: groups[key], items: [] };
        });
        // 处理每个字段
        Object.entries(data).forEach(([key, value]) => {
            const label = key;
            // 确定字段所属分组
            let group = defaultGroup;
            // 创建字段配置
            const item = { label, field: key, copyable: true };
            // 特殊字段处理
            if (Array.isArray(value)) {
                item.render = (val) => val?.join(', ') || '无';
            } else if (typeof value === 'object' && value !== null) {
                item.render = (val) => JSON.stringify(val);
            }
            // 跳过审计字段，它们会在最后单独处理
            if (!['createTime', 'updateTime', 'createBy', 'updateBy'].includes(key)) {
                group.items.push(item);
            }
        });

        // 添加审计信息
        const auditGroup = {
            title: '审计信息',
            items: [
                { label: '创建时间', field: 'createTime' },
                { label: '创建人', field: 'createBy' },
                { label: '更新时间', field: 'updateTime' },
                { label: '更新人', field: 'updateBy' }
            ]
        };

        // 确保默认分组始终存在
        const result = [defaultGroup];

        // 添加其他分组
        Object.values(groups).forEach((group) => {
            if (group.title !== defaultGroup.title && group.items.length > 0) result.push(group);
        });
        // 添加审计信息
        result.push(auditGroup);
        return result;
    };

    React.useEffect(() => {
        if (!open || !id) {
            setData(null);
            return;
        }
        setLoading(true);
        service.findData(apiPath, id)
            .then((data) => {
                let processedData = data || null;
                if (beforeLoad) {
                    processedData = beforeLoad(processedData);
                }
                if (afterLoad) {
                    processedData = afterLoad(processedData);
                }
                setData(processedData);
                setGeneratedSections(generateSections(processedData));
            })
            .finally(() => setLoading(false));
    }, [open, id, apiPath, beforeLoad, afterLoad, autoGenerate, fields]);

    // 默认的复制按钮渲染函数
    const defaultRenderCopy = (val) => (
        <ui.Tooltip title='复制'>
            <icon.CopyOutlined style={{ cursor: 'pointer', marginLeft: 8 }} onClick={() => copy(val ?? '')} />
        </ui.Tooltip>
    );

    const renderCopy = customRenderCopy || defaultRenderCopy;

    const onClose = () => {
        setLoading(false);
        setOpen(false);
    };

    const onClick = () => {
        setOpen(true);
    };

    // 渲染详情区块
    const renderSection = (section) => {
        if (!section) return null;
        const { title, columns = 2, items = [], render } = section;

        if (render) {
            return (
                <>
                    <ui.Divider orientation='left'>{title}</ui.Divider>
                    {render(data)}
                </>
            );
        }

        return (
            <>
                <ui.Divider orientation='left'>{title}</ui.Divider>
                <ui.Descriptions column={columns} size='small' bordered>
                    {items.map((item, index) => {
                        const { label, field, render: itemRender, span } = item;
                        let copyable = true;
                        const value = data?.[field];
                        let content = value;
                        if (itemRender) {
                            content = itemRender(value, data);
                            copyable = false;
                        }
                        if (!content) copyable = false;
                        return (
                            <ui.Descriptions.Item key={index} label={label} span={span}>
                                {content}
                                {copyable && renderCopy(value)}
                            </ui.Descriptions.Item>
                        );
                    })}
                </ui.Descriptions>
            </>
        );
    };

    // 使用生成的配置或手动配置
    const displaySections = generatedSections.length > 0 ? generatedSections : sections;

    return (
        <>
            <ui.Button onClick={onClick} {...buttonProps}>
                {buttonText}
            </ui.Button>

            <ui.Drawer title={title} placement='right' width='50%' onClose={onClose} open={open} {...drawerProps}>
                {loading ? (
                    <ui.Spin />
                ) : data ? (
                    <div>
                        {displaySections.map((section, index) => (
                            <React.Fragment key={index}>{renderSection(section)}</React.Fragment>
                        ))}
                    </div>
                ) : (
                    <div>无数据</div>
                )}
            </ui.Drawer>
        </>
    );
}
