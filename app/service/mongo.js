import * as fetch from '#app/utils/fetch';
const api_version = 'v3';

export const getPageData = async (table, params) => {
  const { skip, limit, filter } = params;
  const page = skip === 0 ? 1 : skip / limit + 1;
  const api_path = `/api/${api_version}/${table}/list?page=${page}&limit=${limit}`;
  return fetch.post(api_path, { ...filter });
};

export const queryData = async (table) => {
  const api_path = `/api/${api_version}/${table}/list`;
  return fetch.post(api_path);
};

export const findData = async (table, id) => {
  const api_path = `/api/${api_version}/${table}/${id}`;
  return fetch.get(api_path);
};

export const addData = async (table, params) => {
  const api_path = `/api/${api_version}/${table}`;
  return fetch.post(api_path, { ...params });
};

export const deleteData = async (table, id) => {
  const api_path = `/api/${api_version}/${table}/${id}`;
  return fetch.del(api_path);
};

export const updateData = async (table, id, data) => {
  const api_path = `/api/${api_version}/${table}/${id}`;
  return fetch.patch(api_path, { ...data });
};
