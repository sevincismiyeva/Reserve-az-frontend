import axios from 'axios';
import Cookies from "js-cookie";
import { MAIN_URL } from '../constants/Endpoints';
// import { useTranslation } from 'react-i18next';

const getToken = () => {
  return Cookies.get("token") || sessionStorage.getItem("token") || null;
};

const axiosInstance = axios.create({
  baseURL: MAIN_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {

    const token = getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    const lang = localStorage.getItem("i18nextLng");
    config.params = {
      ...config.params,
      lang,
    };

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;