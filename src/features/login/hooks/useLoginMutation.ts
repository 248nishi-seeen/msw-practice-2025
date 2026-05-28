import { useMutation } from "@tanstack/react-query";

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (data: unknown) => {
      console.log("submit", data);

      await new Promise((resolve) => setTimeout(resolve, 1000));
      throw new Error("login failed");

      return data;
    },
  });
};
