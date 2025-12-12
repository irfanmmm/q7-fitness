import { BASE_URL } from '../utils/baseurl';
import axios, { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';
import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';

export const useAxios = (defaultConfig?: AxiosRequestConfig) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const interceptor = axios.interceptors.request.use(
      async (req: InternalAxiosRequestConfig<any>) => {
        const token = storage.getString('token');
        if (token) {
          req.headers = {
            ...req.headers,
            'x-auth-token': token, // ✅ correct way (NO req.headers.set)
          };
        }
        return req;
      },
      err => Promise.reject(err),
    );

    return () => axios.interceptors.request.eject(interceptor);
  }, []);

  const fetchData = async (config: AxiosRequestConfig) => {
    try {
      setLoading(true);

      const response = await axios({
        ...defaultConfig,
        ...config,
        url: `${BASE_URL}${config.url}`,
        headers: {
          ...config.headers,
        },
      });
      setData(response.data);
      return response.data;
    } catch (err: any) {
      setError(err);
      return err;
    } finally {
      setLoading(false);
    }
  };

  return { fetchData, data, loading, error };
};
