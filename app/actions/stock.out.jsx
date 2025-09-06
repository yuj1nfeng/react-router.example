import React from 'react';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import service from '#app/service';
import dayjs from 'dayjs';
import sleep from '#app/utils/sleep';
import g from '#app/config/global';

/**
 * 出库
 */

const title = '出库单';

export default function ({ id, onFinish, buttonText, width = 800, dateFields = [], buttonProps = {}, ...restProps }) {
    const [form] = ui.Form.useForm();
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const handleClick = async () => {
        setOpen(true);
        setLoading(true);
        form.resetFields();
        form.setFieldValue('warehouseId', id);
        setLoading(false);
    };

    const handleCancel = () => {
        form.resetFields();
        setOpen(false);
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const values = await form.validateFields();
            values['date'] = values['date'].format('YYYY-MM-DD');
            values['code'] = g.gen.genStockOutNumber();
            const { code, message } = await await service.addData('stock.out', values);
            // await sleep(2000);
            setLoading(false);
            if (code != 0) {
                ui.message.success(`出库失败:${message}`);
                return;
            }
            ui.message.success('出库成功');

            setOpen(false);
            // 模拟添加流水
            await service.addData('inventory.flow', values);
        } catch (error) {
            setLoading(false);
        }

    };

    return (
        <>
            <ui.Button autoInsertSpace={false} onClick={handleClick} {...buttonProps}>
                {buttonText}
            </ui.Button>
            <ui.Modal title={title} confirmLoading={loading} open={open} onCancel={handleCancel} onOk={handleSave} width={width} maskClosable={false} keyboard={false} okText='出库' cancelText='取消' destroyOnClose {...restProps}>
                <ui.Form form={form} layout='horizontal' labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} style={{ margin: '24px auto' }} {...restProps}>
                    <ui.Row gutter={16}>
                        <ui.Col span={12}>
                            <ui.Form.Item label='仓库' name='warehouseId' rules={[{ required: true }]}>
                                <ui.Select options={g.options['warehouse']} disabled={!!id} placeholder='请选择仓库' />
                            </ui.Form.Item>
                        </ui.Col>
                        <ui.Col span={12}>
                            <ui.Form.Item label='出库日期' name='date' initialValue={dayjs()}>
                                <ui.DatePicker style={{ width: '100%' }} />
                            </ui.Form.Item>
                        </ui.Col>
                        {/* <ui.Col span={12}>
                            <ui.Form.Item label='供应商' name='supplierName' rules={[{ required: true }]}>
                                <ui.Select options={g.options['supplier']} placeholder='请选择供应商' showSearch filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())} />
                            </ui.Form.Item>
                        </ui.Col> */}
                        <ui.Col span={12}>
                            <ui.Form.Item label='出库类型' name='flowType' initialValue={g.options['outbound.type'][0].value}>
                                <ui.Select options={g.options['outbound.type']} />
                            </ui.Form.Item>
                        </ui.Col>
                        <ui.Col span={12}>
                            <ui.Form.Item label='物品名称' name='itemName' rules={[{ required: true }]}>
                                <ui.Input placeholder='请输入物品名称' prefix={<icon.ProductOutlined />} />
                            </ui.Form.Item>
                        </ui.Col>
                        <ui.Col span={12}>
                            <ui.Form.Item label='出库数量' name='quantity' initialValue={1}>
                                <ui.InputNumber style={{ width: '100%' }} min={1} />
                            </ui.Form.Item>
                        </ui.Col>
                        <ui.Col span={12}>
                            <ui.Form.Item label='单位' name='unit' initialValue={g.options['unit'][0].value}>
                                <ui.Select options={g.options['unit']} />
                            </ui.Form.Item>
                        </ui.Col>

                        <ui.Col span={24}>
                            <ui.Form.Item label='备注' name='remarks' labelCol={{ span: 3 }} wrapperCol={{ span: 21 }}>
                                <ui.Input.TextArea rows={4} placeholder='请输入备注信息' />
                            </ui.Form.Item>
                        </ui.Col>
                    </ui.Row>
                </ui.Form>
            </ui.Modal>
        </>
    );
}
