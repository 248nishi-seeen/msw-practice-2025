// src/api/users.ts

import { api } from "./client";

/* generateで作成したものを使用 */
export const getUsers = async () => {
  return api.usersGet();
};

export const createUser = async (name: string, email: string) => {
  return api.usersPost({
    usersPostRequest: { fullName: name, email },
  });
};

export const updateUser = async (id: number, name: string) => {
  return api.usersIdPut({
    id,
    usersIdPutRequest: { fullName: name },
  });
};

export const deleteUser = async (id: number) => {
  return api.usersIdDelete({
    id,
  });
};

// // reactでのAPI呼び出しのファイル

// export type User = {
//   id: number;
//   name: string;
//   email: string;
// };

// // GET /api/users

// export const getUsers = async (): Promise<User[]> => {
//   const res = await fetch("/api/users");
//   if (!res.ok) {
//     throw new Error("ユーザーが見つかりません。");
//   }
//   return res.json();
// };

// // // POST /api/users

// export const createUser = async (user: Omit<User, "id">) => {
//   const res = await fetch("/api/users", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(user),
//   });
//   if (!res.ok) {
//     throw new Error("ユーザーの作成に失敗しました。");
//   }
//   return res.json();
// };

// // PUT
// export const updateUser = async (id: number, name: string) => {
//   const res = await fetch("/api/users", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ id, name }),
//   });
//   return res.json();
// };

// // DELETE
// export const deleteUser = async (id: number) => {
//   const res = await fetch("/api/users", {
//     method: "DELETE",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ id }),
//   });
//   return res.json();
// };
