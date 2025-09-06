import React from 'react';
import * as ui from 'antd';
import service from '#app/service';
import dayjs from 'dayjs';
import sleep from '#app/utils/sleep';

/**
 * DataEdit 组件
 * @param {Object} props
 * @param {string} props.title - 模态框标题
 * @param {string} props.buttonText - 按钮文字
 * @param {string} props.apiPath - API路径
 * @param {React.Component} props.formComponent - 表单组件
 * @param {Function} props.onFinish - 完成后的回调
 * @param {number} props.width - 模态框宽度
 * @param {Object} props.initialValues - 表单初始值
 * @param {boolean} props.isEdit - 是否为编辑模式
 * @param {string|number} props.id - 编辑时的ID
 * @param {string[]} props.dateFields - 日期字段数组
 * @param {Object} props.buttonProps - 按钮的其他属性
 */
export default function ({ title, buttonText, apiPath, formComponent: FormComponent, onFinish, width = 800, initialValues = {}, isEdit = false, id, dateFields = [], buttonProps = {}, ...restProps }) {
    const [form] = ui.Form.useForm();
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const handleClick = async () => {
        setOpen(true);
        setLoading(true);
        form.resetFields();
        if (!isEdit) {
            await sleep(400);
            setLoading(false);
            return;
        }
        const data = await service.findData(apiPath, id);
        setLoading(false);
        for (const key in data) {
            let value = data[key];
            if (dateFields.includes(key)) value = dayjs(value);
            form.setFieldValue(key, value);
            await sleep(20);
        }
    };

    const handleCancel = () => {
        form.resetFields();
        setOpen(false);
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const values = await form.validateFields();

            for (const key in values) {
                if (values[key] && typeof values[key] == 'object' && dayjs(values[key]).isValid()) {
                    if (dayjs(values[key]).isValid()) {
                        values[key] = dayjs(values[key]).format('YYYY-MM-DD HH:mm:ss');
                    }
                }
            }

            const apiMethod = isEdit ? service.updateData : service.addData;
            const apiParams = isEdit ? [apiPath, id, values] : [apiPath, values];

            const data = await apiMethod(...apiParams);
            if (data.code !== 0) {
                ui.message.error(data.message || `${isEdit ? '保存' : '添加'}失败`);
                return;
            }

            ui.message.success(`${isEdit ? '保存' : '添加'}成功`);
            setOpen(false);
            form.resetFields();
            onFinish && onFinish();
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <ui.Button autoInsertSpace={false} onClick={handleClick} {...buttonProps}>
                {buttonText}
            </ui.Button>
            <ui.Modal title={title} open={open} onCancel={handleCancel} onOk={handleSave} width={width} maskClosable={false} keyboard={false} okText='保存' cancelText='取消' destroyOnClose {...restProps}>
                <FormComponent form={form} loading={loading} initialValues={initialValues} />
            </ui.Modal>
        </>
    );
}
