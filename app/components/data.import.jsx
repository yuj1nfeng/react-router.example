import React from 'react';
import * as ui from 'antd';
import * as icon from '@ant-design/icons';
import * as XLSX from 'xlsx';
import * as yaml from 'js-yaml';
import service from '#app/service';

const acceptFileTypes = ['.json', '.xlsx', '.xls', '.csv', '.yml', '.yaml'];
/**
 * DataImport 组件
 * @param {Object} props
 * @param {string} props.title - 模态框标题
 * @param {string} props.apiPath - API路径
 * @param {Function} props.onFinish - 导入完成后的回调
 * @param {string} props.buttonText - 按钮文字
 * @param {Object} props.buttonProps - 按钮的其他属性
 * @param {Object} props.modalProps - Modal的其他属性
 * @param {Function} props.beforeImport - 导入前的数据处理函数
 * @param {Function} props.onImportSuccess - 单条数据导入成功的回调
 * @param {Function} props.onImportError - 单条数据导入失败的回调
 * @param {Array} props.acceptFileTypes - 接受的文件类型
 * @param {Object} props.tableProps - Table的其他属性
 */
export default function ImportData({ title = '导入数据', apiPath, onFinish, buttonText = '导入', buttonProps = {}, modalProps = {}, beforeImport, onImportSuccess, onImportError, tableProps = {} }) {
    const [visible, setVisible] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [importingIndex, setImportingIndex] = React.useState(-1);
    const [parsedData, setParsedData] = React.useState([]);
    const [columns, setColumns] = React.useState([]);
    const [progress, setProgress] = React.useState(0);
    const [parseProgress, setParseProgress] = React.useState(0);
    const [parsing, setParsing] = React.useState(false);

    // 文件解析处理
    const handleParse = async (file) => {
        try {
            setParsing(true);
            setParseProgress(0);
            let data;

            // 对于文本文件使用 chunk 方式读取以显示进度
            if (file.name.endsWith('.json') || file.name.endsWith('.yml') || file.name.endsWith('.yaml')) {
                const chunkSize = 64 * 1024; // 64KB chunks
                const fileSize = file.size;
                let offset = 0;
                let result = '';

                while (offset < fileSize) {
                    const chunk = file.slice(offset, offset + chunkSize);
                    const text = await chunk.text();
                    result += text;
                    offset += chunkSize;
                    setParseProgress(Math.floor((offset / fileSize) * 100));
                    await new Promise((resolve) => setTimeout(resolve, 0));
                }

                if (file.name.endsWith('.json')) {
                    data = JSON.parse(result);
                } else {
                    const yamlData = yaml.load(result);
                    if (!Array.isArray(yamlData)) {
                        throw new Error('YAML 文件必须包含数组数据');
                    }
                    data = yamlData;
                }
            } else if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv')) {
                const chunkSize = 64 * 1024;
                const fileSize = file.size;
                let offset = 0;
                const chunks = [];

                while (offset < fileSize) {
                    const chunk = file.slice(offset, offset + chunkSize);
                    chunks.push(await chunk.arrayBuffer());
                    offset += chunkSize;
                    setParseProgress(Math.floor((offset / fileSize) * 100));
                    await new Promise((resolve) => setTimeout(resolve, 0));
                }

                const fileBuffer = new Uint8Array(fileSize);
                let position = 0;
                for (const chunk of chunks) {
                    fileBuffer.set(new Uint8Array(chunk), position);
                    position += chunk.byteLength;
                }

                const workbook = XLSX.read(fileBuffer);
                const worksheet = workbook.Sheets[workbook.SheetNames[0]];
                data = XLSX.utils.sheet_to_json(worksheet);
            }

            if (data && data.length > 0) {
                // 从第一条数据中提取字段生成列定义
                const firstRow = data[0];
                const dynamicColumns = Object.keys(firstRow).map((key) => ({
                    title: key,
                    dataIndex: key,
                    width: 150,
                    ellipsis: true
                }));

                // 添加状态列
                dynamicColumns.push({
                    title: '状态',
                    dataIndex: 'status',
                    width: 100,
                    fixed: 'right',
                    render: (status) => {
                        const statusMap = {
                            success: <span style={{ color: '#52c41a' }}>导入成功</span>,
                            error: <span style={{ color: '#ff4d4f' }}>导入失败</span>,
                            pending: <span style={{ color: '#8c8c8c' }}>待导入</span>
                        };
                        return status === 'importing' ? <span style={{ color: '#1890ff' }}>导入中...</span> : statusMap[status];
                    }
                });

                setColumns(dynamicColumns);
            }

            // 添加状态字段
            const formattedData = data.map((item, index) => ({
                ...item,
                key: index,
                status: 'pending'
            }));

            setParsedData(formattedData);
            setParseProgress(100);
            await new Promise((resolve) => setTimeout(resolve, 300));
            setParsing(false);
            setParseProgress(0);
            return false;
        } catch (error) {
            setParsing(false);
            setParseProgress(0);
            ui.message.error('文件解析失败: ' + error.message);
            return false;
        }
    };

    // 开始导入
    const handleImport = async () => {
        setLoading(true);
        setProgress(0);
        const total = parsedData.length;

        for (let i = 0; i < total; i++) {
            setImportingIndex(i);
            try {
                let data = parsedData[i];
                if (beforeImport) {
                    data = await beforeImport(data);
                }

                const result = await service.addData(apiPath, data);
                setParsedData((prev) => prev.map((item, index) => (index === i ? { ...item, status: result.code == 0 ? 'success' : 'error' } : item)));

                setProgress(Math.round(((i + 1) / total) * 100));

                if (result.code == 0) {
                    onImportSuccess && onImportSuccess(data, i);
                } else {
                    onImportError && onImportError(data, i, result.message);
                    ui.message.error(`第 ${i + 1} 条数据导入失败`);
                }
            } catch (error) {
                setParsedData((prev) => prev.map((item, index) => (index === i ? { ...item, status: 'error' } : item)));
                onImportError && onImportError(parsedData[i], i, error.message);
            }
        }
        setLoading(false);
        setImportingIndex(-1);
        ui.message.success('导入完成');
        onFinish && onFinish();
    };

    const handleClear = () => {
        setParsedData([]);
        setColumns([]);
        setProgress(0);
        setParsing(false);
        setParseProgress(0);
    };

    const handleOpen = () => {
        setVisible(true);
        handleClear();
    };

    // 添加统计计算函数
    const getStats = () => {
        if (!parsedData.length) return null;
        const total = parsedData.length;
        const success = parsedData.filter((item) => item.status === 'success').length;
        const error = parsedData.filter((item) => item.status === 'error').length;
        return { total, success, error };
    };

    return (
        <>
            <ui.Button autoInsertSpace={false} onClick={handleOpen} icon={<icon.InboxOutlined />} {...buttonProps}>
                {buttonText}
            </ui.Button>

            <ui.Modal
                title={title}
                open={visible}
                maskClosable={false}
                keyboard={false}
                onCancel={() => setVisible(false)}
                width={1000}
                footer={[
                    <ui.Button key='cancel' onClick={() => setVisible(false)}>
                        取消
                    </ui.Button>,
                    <ui.Button key='clear' onClick={handleClear} disabled={!parsedData.length}>
                        清空数据
                    </ui.Button>,
                    <ui.Button key='import' type='primary' onClick={handleImport} loading={loading} disabled={!parsedData.length}>
                        开始导入
                    </ui.Button>
                ]}
                {...modalProps}>
                <ui.Space direction='vertical' style={{ width: '100%' }}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 16,
                            minHeight: 180
                        }}>
                        <ui.Upload.Dragger accept={acceptFileTypes.join(',')} beforeUpload={handleParse} showUploadList={false} disabled={loading} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <p className='ant-upload-drag-icon'>
                                <icon.InboxOutlined style={{ fontSize: 48 }} />
                            </p>
                            <p className='ant-upload-text' style={{ fontSize: 16, margin: '16px 0' }}>
                                点击或拖拽文件到此区域
                            </p>
                            <p className='ant-upload-hint'>支持 {acceptFileTypes.map((type) => type.replace('.', '')).join('、')} 格式</p>
                        </ui.Upload.Dragger>

                        <div style={{ padding: '24px', background: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                            <h4 style={{ margin: '0 0 24px 0', fontSize: 16, textAlign: 'center', color: '#1890ff' }}>数据统计</h4>
                            {getStats() ? (
                                <ui.Row gutter={[16, 16]}>
                                    <ui.Col span={24}>
                                        <ui.Card>
                                            <ui.Statistic title='总数据量' value={getStats().total} prefix={<icon.FileTextOutlined />} valueStyle={{ color: '#1890ff' }} />
                                        </ui.Card>
                                    </ui.Col>
                                    <ui.Col span={12}>
                                        <ui.Card>
                                            <ui.Statistic title='导入成功' value={getStats().success} prefix={<icon.CheckCircleOutlined />} valueStyle={{ color: '#52c41a' }} />
                                        </ui.Card>
                                    </ui.Col>
                                    <ui.Col span={12}>
                                        <ui.Card>
                                            <ui.Statistic title='导入失败' value={getStats().error} prefix={<icon.CloseCircleOutlined />} valueStyle={{ color: '#ff4d4f' }} />
                                        </ui.Card>
                                    </ui.Col>
                                </ui.Row>
                            ) : (
                                <div style={{ textAlign: 'center', color: '#8c8c8c', fontSize: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                                    <icon.FileTextOutlined style={{ fontSize: 32 }} />
                                    <span>请先导入文件</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {parsing && <ui.Progress percent={parseProgress} status={parseProgress === 100 ? 'success' : 'active'} style={{ marginBottom: 16 }} />}

                    {parsedData.length > 0 && (
                        <>
                            {loading && <ui.Progress percent={progress} status={progress === 100 ? 'success' : 'active'} style={{ marginBottom: 16 }} />}
                            <ui.Table columns={columns} dataSource={parsedData} size='small' pagination={false} scroll={{ x: 'max-content', y: 300 }} virtual rowHeight={32} style={{ willChange: 'transform', overscrollBehavior: 'contain' }} {...tableProps} />
                        </>
                    )}
                </ui.Space>
            </ui.Modal>
        </>
    );
}
