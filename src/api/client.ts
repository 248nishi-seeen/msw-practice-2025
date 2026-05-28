import axios, { AxiosRequestConfig } from "axios";

export const apiClient = async <T>(
  url: string,
  options: AxiosRequestConfig,
): Promise<T> => {
  const res = await axios({
    url,
    ...options,
    baseURL: "http://localhost:3001",
  });

  return res.data;
};
