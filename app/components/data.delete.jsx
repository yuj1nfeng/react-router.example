import React from 'react';
import * as ui from 'antd';
import service from '#app/service';

/**
 * DataDelete 组件
 * @param {Object} props
 * @param {string|number} props.id - 要删除的ID
 * @param {string} props.apiPath - API路径
 * @param {Function} props.onFinish - 删除成功后的回调
 * @param {string} props.title - 确认框标题
 * @param {string} props.description - 确认框描述
 * @param {string} props.buttonText - 按钮文字
 * @param {Function} props.beforeDelete - 删除前的检查函数，返回Promise<boolean>
 * @param {string} props.successMessage - 成功提示信息
 * @param {string} props.errorMessage - 错误提示信息
 * @param {Object} props.buttonProps - 按钮的其他属性
 * @param {Object} props.popconfirmProps - Popconfirm的其他属性
 */
export default function DeleteConfirm({ id, apiPath, onFinish, title = '确认删除?', description = '删除后不可恢复，是否继续?', buttonText = '删除', beforeDelete, successMessage = '删除成功', errorMessage = '删除失败', buttonProps = {}, popconfirmProps = {} }) {
    const handleConfirm = async () => {
        try {
            // 执行删除前的检查
            if (beforeDelete) {
                const canDelete = await beforeDelete(id);
                if (!canDelete) {
                    return;
                }
            }
            await service.deleteData(apiPath, id);
            ui.message.success(successMessage);
            onFinish && onFinish();

        } catch (error) {
            ui.message.error(error.message || errorMessage);
        }
    };

    return (
        <ui.Popconfirm title={title} description={description} okText='确认' cancelText='取消' onConfirm={handleConfirm} {...popconfirmProps}>
            <ui.Button {...buttonProps}>
                {buttonText}
            </ui.Button>
        </ui.Popconfirm>
    );
}
