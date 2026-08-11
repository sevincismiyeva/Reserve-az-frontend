import { useQuery } from '@tanstack/react-query';
import { getData, getOneData } from '../api/requests';
import { useTranslation } from 'react-i18next';

export const useGet = (key, endpoint) => {
  const lang = localStorage.getItem("i18nextLng")
  return useQuery({
    queryKey: [key, lang],
    queryFn: () => getData(endpoint),
    onError: (error) => {
      console.error(`Error fetching data: ${error.message || error}`);
    },
  });
};

export const useGetOne = (key, endpoint, slug) => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: [key, slug, i18n.language],
    queryFn: () => getOneData(endpoint, slug),
    onError: (error) => console.error(error),
  });
};