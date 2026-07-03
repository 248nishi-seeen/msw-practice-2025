import axios from "axios";

export const apiClient = async <T>(url: string, options: any): Promise<T> => {
  const res = await axios({
    url,
    baseURL: "http://localhost:3001",
    method: options.method,
    data: options.body ?? options.data, // ← ここが重要
    headers: options.headers,
  });

  return res.data;
};
