
import * as ui from 'antd';
import dayjs from 'dayjs';
import dic from '#app/config/dic';
export default [
    { title: '产品名称', dataIndex: 'productName', width: 200 },
    { title: '产品编号', dataIndex: 'productCode', width: 150 },
    { title: '产品类别', dataIndex: 'productCategory', width: 150 },

    { title: '产品价格', dataIndex: 'productPrice', width: 150 },
    { title: '库存数量', dataIndex: 'inventoryQuantity', width: 120 },
    { title: '最低库存预警值', dataIndex: 'minInventoryWarning', width: 120 },
    { title: '供应商', dataIndex: 'supplierId', width: 150 },
    { title: '产品状态', dataIndex: 'productStatus', width: 100, render: (value) => dic['product.status'][value] ?? '' },
    { title: '负责人', dataIndex: 'responsiblePerson' },

    { title: '产品图片', dataIndex: 'productImage', hidden: true },
    { title: '产品描述', dataIndex: 'productDescription', hidden: true },
    { title: '产品 ID', dataIndex: 'productId', hidden: true },
    { title: '备注', dataIndex: 'remarks', hidden: true }

];
