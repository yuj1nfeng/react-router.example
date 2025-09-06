import React from 'react';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import * as XLSX from 'xlsx';
import * as yaml from 'js-yaml';
import service from '#app/service';
import { buildMongoFilter } from '#app/utils/filter';

const exportFormats = ['excel', 'csv', 'json', 'yaml', 'markdown'];

/**
 * DataExport 组件
 * @param {Object} props
 * @param {string} props.title - 模态框标题
 * @param {string} props.apiPath - API路径
 * @param {string} props.exportName - 导出文件名
 * @param {Array} props.columns - 字段配置数组
 * @param {Object} props.queryForm - 查询表单实例
 * @param {Array} props.pageData - 当前页数据
 * @param {string} props.buttonText - 按钮文字
 * @param {Object} props.buttonProps - 按钮的其他属性
 * @param {Object} props.modalProps - Modal的其他属性
 * @param {Function} props.beforeExport - 导出前的数据处理函数
 * @param {Object} props.exportFormProps - 导出表单的其他属性
 */
export default function ({ title = '导出数据', apiPath, exportName = 'data', columns = [], queryForm, pageData = [], selectedData = [], buttonText = '导出', buttonProps = {}, modalProps = {}, beforeExport, exportFormProps = {} }) {
    const [form] = ui.Form.useForm();
    const [open, setOpen] = React.useState(false);
    const [fields, setFields] = React.useState([]);

    // 导出功能
    const handleExport = async () => {
        try {
            const values = await form.validateFields();
            const selectedFields = values.exportFields;
            const selectedFormat = values.exportFormat;
            const selectedScope = values.exportScope;

            let data = [];
            switch (selectedScope) {
                case 'selected': {
                    data = selectedData;
                    break;
                }
                case 'current': {
                    data = pageData;
                    break;
                }
                case 'all': {
                    const queryValues = queryForm.getFieldsValue();
                    const filter = buildMongoFilter(queryValues);
                    const resp = await service.queryData(apiPath, filter);
                    data = resp.data;
                }
            }
            if (!selectedFields || !selectedFields.length) {
                ui.message.error('请选择要导出的字段');
                return;
            }

            // 数据处理
            if (beforeExport) {
                data = await beforeExport(data, selectedFields);
            }

            let blob, filename;

            switch (selectedFormat) {
                case 'json':
                    blob = new Blob(
                        [
                            JSON.stringify(
                                data.map((item) => {
                                    const obj = {};
                                    selectedFields.forEach((field) => {
                                        obj[field] = item[field];
                                    });
                                    return obj;
                                }),
                                null,
                                2
                            )
                        ],
                        { type: 'application/json' }
                    );
                    filename = `${exportName}.json`;
                    break;

                case 'yaml':
                    blob = new Blob(
                        [
                            yaml.dump(
                                data.map((item) => {
                                    const obj = {};
                                    selectedFields.forEach((field) => {
                                        obj[field] = item[field];
                                    });
                                    return obj;
                                })
                            )
                        ],
                        { type: 'text/yaml' }
                    );
                    filename = `${exportName}.yml`;
                    break;

                case 'csv':
                    const csvHeader = fields.filter((opt) => selectedFields.includes(opt.value)).map((opt) => opt.label);
                    const csvRows = data.map((item) => selectedFields.map((field) => `"${(item[field] ?? '').toString().replace(/"/g, '""')}"`).join(','));
                    const csvContent = [csvHeader.join(','), ...csvRows].join('\r\n');
                    blob = new Blob([csvContent], { type: 'text/csv' });
                    filename = `${exportName}.csv`;
                    break;

                case 'excel':
                    const ws = XLSX.utils.json_to_sheet(
                        data.map((item) => {
                            const obj = {};
                            fields.forEach((opt) => {
                                if (selectedFields.includes(opt.value)) {
                                    obj[opt.label] = item[opt.value];
                                }
                            });
                            return obj;
                        })
                    );
                    const wb = XLSX.utils.book_new();
                    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
                    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
                    blob = new Blob([excelBuffer], {
                        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                    });
                    filename = `${exportName}.xlsx`;
                    break;

                case 'md':
                    const mdHeader =
                        '|' +
                        fields
                            .filter((opt) => selectedFields.includes(opt.value))
                            .map((opt) => opt.label)
                            .join(' | ') +
                        '|';
                    const mdSplit = '|' + selectedFields.map(() => '---').join('|') + '|';
                    const mdRows = data.map(
                        (item) =>
                            '|' +
                            selectedFields
                                .map((field) => {
                                    const value = item[field];
                                    if (value === null || value === undefined) return '';
                                    if (typeof value === 'boolean') return value ? '是' : '否';
                                    if (typeof value === 'object') return JSON.stringify(value);
                                    return value.toString();
                                })
                                .join(' | ') +
                            '|'
                    );
                    const mdContent = [mdHeader, mdSplit, ...mdRows].join('\n');
                    blob = new Blob([mdContent], { type: 'text/markdown' });
                    filename = `${exportName}.md`;
                    break;

                default:
                    ui.message.error('不支持的导出格式');
                    return;
            }

            // 下载文件
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            ui.message.success('导出成功');
            setOpen(false);
        } catch (error) {
            ui.message.error('导出失败: ' + error.message);
        }
    };
    React.useEffect(() => {
        setFields(
            columns.map((p) => {
                return { label: p.title, value: p.dataIndex };
            })
        );
    }, []);

    return (
        <>
            <ui.Button autoInsertSpace={false} icon={<icon.UploadOutlined rotate={180} />} onClick={() => setOpen(true)} {...buttonProps}>
                {buttonText}
            </ui.Button>
            <ui.Modal
                title={title}
                open={open}
                onCancel={() => setOpen(false)}
                maskClosable={false}
                keyboard={false}
                footer={[
                    <ui.Button key='cancel' onClick={() => setOpen(false)}>
                        取消
                    </ui.Button>,
                    <ui.Button key='export' type='primary' onClick={handleExport}>
                        导出
                    </ui.Button>
                ]}
                {...modalProps}>
                <ui.Form
                    form={form}
                    layout='vertical'
                    initialValues={{
                        exportFormat: 'excel',
                        exportScope: 'current',
                        exportFields: fields.map((f) => f.value)
                    }}
                    {...exportFormProps}>
                    <ui.Form.Item name='exportFormat' label='导出格式' rules={[{ required: true, message: '请选择导出格式' }]}>
                        <ui.Radio.Group>
                            {exportFormats.map((format) => (
                                <ui.Radio key={format} value={format}>
                                    {format.toUpperCase()}
                                </ui.Radio>
                            ))}
                        </ui.Radio.Group>
                    </ui.Form.Item>

                    <ui.Form.Item name='exportScope' label='导出范围' rules={[{ required: true, message: '请选择导出范围' }]}>
                        <ui.Radio.Group>
                            <ui.Radio value='selected'>当前选中数据</ui.Radio>
                            <ui.Radio value='current'>当前页数据</ui.Radio>
                            <ui.Radio value='all'>全部数据</ui.Radio>
                        </ui.Radio.Group>
                    </ui.Form.Item>
                    <ui.Form.Item name='exportFields' label='导出字段' initialValue={fields.map((f) => f.dataIndex)} rules={[{ required: true, message: '请选择导出字段' }]}>
                        <ui.Select mode='multiple' allowClear style={{ minWidth: 240, maxWidth: 400 }} placeholder='请选择导出字段' options={fields.map((f) => ({ label: f.label, value: f.value }))} maxTagCount='responsive' />
                    </ui.Form.Item>
                </ui.Form>
            </ui.Modal>
        </>
    );
}
