import type { NextApiRequest, NextApiResponse } from "next";

let users = [{ id: 1, name: "Taro", email: "test@test.com" }];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // GET
  if (req.method === "GET") {
    return res.status(200).json(users);
  }

  // POST
  if (req.method === "POST") {
    const newUser = {
      id: Date.now(),
      ...req.body,
    };
    users.push(newUser);
    return res.status(200).json(newUser);
  }

  // PUT（更新）
  if (req.method === "PUT") {
    const { id, name } = req.body;

    users = users.map((user) => (user.id === id ? { ...user, name } : user));

    return res.status(200).json({ id, name });
  }

  // DELETE（削除）
  if (req.method === "DELETE") {
    const { id } = req.body;

    users = users.filter((user) => user.id !== id);

    return res.status(200).json({ id });
  }

  return res.status(405).end();
}
