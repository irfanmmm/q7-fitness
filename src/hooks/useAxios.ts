import { BASE_URL } from '../utils/baseurl';
// import axios, { AxiosRequestConfig } from './../../node_modules/axios/index.d';
import axios, { AxiosRequestConfig } from 'axios';
import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
export const useAxios = (defultconfig?: AxiosRequestConfig) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, seData] = useState(null);

  useEffect(() => {
    axios.interceptors.request.use(
      async (req: any) => {
        const token = storage.getString('token');
        if (token) {
          req.headers = {
            ...req.headers,
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
            'Content-Type': 'application/json',
          };
        }
        return req;
      },
      error => {
        return Promise.reject(error);
      },
    );
  }, []);

  const fetchData = async (config: AxiosRequestConfig) => {
    try {
      setLoading(true);
      const response = await axios({
        ...config,
        ...defultconfig,
        url: `${BASE_URL}${config.url}`,
      });
      seData(response.data);
      return response.data;
    } catch (error) {
      console.log(error.message, `${BASE_URL}${config.url}`);
      setError(error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchData,
    data,
    loading,
    error,
  };
};
