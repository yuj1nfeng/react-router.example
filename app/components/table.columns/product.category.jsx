
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '分类名称', dataIndex: 'categoryName', width: 200 },
    { title: '分类编码', dataIndex: 'categoryCode', width: 150 },
    { title: '上级分类', dataIndex: 'parentCategory', width: 150 },
    { title: '分类描述', dataIndex: 'categoryDescription', width: 300, ellipsis: true },
    { title: '显示顺序', dataIndex: 'displayOrder', width: 100 },
    { title: '状态', dataIndex: 'categoryStatus', width: 100, render: (value) => dic['product.category.status'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '分类图标', dataIndex: 'categoryIcon', hidden: true },
    { title: '分类 ID', dataIndex: 'categoryId', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
