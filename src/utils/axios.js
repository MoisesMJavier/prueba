import axios from 'axios';

import { HOST, HOST_API } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: HOST_API });

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong')
);

export default axiosInstance;

const instance = axios.create({ baseURL: HOST });
instance.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong')
);
export { instance };

// ----------------------------------------------------------------------

export const fetcher = async (args) => {
  const [url, data, config] = Array.isArray(args) ? args : [args];

  const accessToken = localStorage.getItem('accessToken');

  const res = await instance.get(url, data, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Token: accessToken,
    },
    ...config,
  });

  return res.data;
};

export const fetcherGet = async (args) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await instance.get(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...config,
  });

  return res.data;
};

export const fetcherPost = async (args, payloadKey, payloadValue) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const payload = payloadKey
    ? {
        [payloadKey]: payloadValue, // Esto genera { desarrollo: 14 } si payloadKey es 'desarrollo' y payloadValue es 14
      }
    : payloadValue;

  const res = await instance.post(url, payload, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...config,
    },
  });

  return res.data;
};

export const fetcherFormData = async (args, encodedPayload) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const formData = new FormData();
  formData.append('', encodedPayload); // Campo sin nombre

  // Debug: Verifica el FormData
  // console.log([...formData.entries()]); // Debe mostrar ["", "eyJ0eXBl..."]

  const res = await instance.post(url, encodedPayload, { headers: config });
  return res.data;
};

export const fetcherRawText = async (url, textPayload, config = {}) => {
  const headers = {
    'Content-Type': 'text/plain', // Importante para texto plano
    ...config.headers, // Mantiene cualquier header adicional del config
  };

  const res = await instance.post(url, textPayload, {
    ...config,
    headers,
  });

  return res.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    me: '/api/auth/me',
    login: '/api/auth/login',
    register: '/api/auth/register',
  },
  mail: {
    list: '/api/mail/list',
    details: '/api/mail/details',
    labels: '/api/mail/labels',
  },
  post: {
    list: '/api/post/list',
    details: '/api/post/details',
    latest: '/api/post/latest',
    search: '/api/post/search',
  },
  product: {
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
  init_pagos: 'init_pagosGPH',
  get_condominios: 'get_condominios',
  get_referenciaCM: 'get_referenciaCM',
  plan_pagoGPH_online: 'plan_pagoGPH_online',
};
