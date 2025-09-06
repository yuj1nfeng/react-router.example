import dic from '#app/config/dic';
import service from '#app/service';
import Mock from 'mockjs';

const options = {};
for (let key in dic) {
  options[key] = [];
  for (const value in dic[key]) {
    options[key].push({ label: dic[key][value], value: value });
  }
}

{
  options['warehouse'] = [];
  dic['warehouse'] = {};
  const resp = await service.queryData('warehouse');
  const data = resp;
  for (const item of data) {
    options['warehouse'].push({ label: item.warehouseName, value: item.id });
    dic['warehouse'][item.id] = item.warehouseName;
  }
}

{
  options['supplier'] = [];
  dic['supplier'] = {};
  const resp = await service.queryData('supplier');
  const data = resp;
  for (const item of data) {
    options['supplier'].push({ label: item.name, value: item.id });
    dic['supplier'][item.id] = item.name;
  }
}

const genStockInNumber = () => Mock.mock('SI@string("number", 8)');
const genStockOutNumber = () => Mock.mock('SO@string("number", 8)');
const genStockTransferNumber = () => Mock.mock('ST@string("number", 8)');

export default {
  dic: dic,
  options: options,
  // 分页器配置
  paginationSettings: {
    showSizeChanger: true,
    pageSizeOptions: ['50', '100', '200', '500'],
    showTotal: (t) => `共 ${t} 条`
  },
  gen: { genStockInNumber, genStockOutNumber, genStockTransferNumber }
};
