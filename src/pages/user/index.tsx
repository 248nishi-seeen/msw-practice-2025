import { useEffect, useState } from "react";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "@/api/users";
import { Button, Input } from "@mui/material";
import { User } from "@/api/generated";


// react query なし openapi.yamlから OpenAPI Generatoで自動生成されたものを使用しやすくするためにwrapしたものをhooksで自分で作成したものを使用(下記の部分)
// import {createUser,deleteUser,getUsers,updateUser,} from "@/api/users";
export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // /users/index.tsxの方はreact queryを使用して下記のサーバー関連の状態管理が簡単となる
  // const { data, isLoading } = useGetUsers();これだけで良くなる。
  useEffect(() => {
    // GET
    const fetchUsers = async () => {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  //  setUsers の意味（重要）
  // setUsers((prev) => [...prev, newUser]);

  // これが一番重要です。

  // 分解
  // prev
  // 今までの users 配列

  // 例

  // [
  //   { id: 1, name: "Taro" },
  //   { id: 2, name: "Jiro" }
  // ]
  // [...prev, newUser]
  // [
  //   { id: 1, name: "Taro" },
  //   { id: 2, name: "Jiro" },
  //   { id: 0.123, name: "NewUser" } ← 追加
  // ]

  // 👉 配列に1件追加
  // POST
  const handleCreate = async () => {
    const newUser = await createUser(name, email);
    setUsers((prev) => [...prev, newUser]);
  };

  // PUT(更新)
  const handleUpdate = async (id: number) => {
    const newName = prompt("新しい名前を入力");
    if (!newName) return;
    await updateUser(id, newName);

    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, name: newName } : user)),
    );
  };

  // 削除
  const handleDelete = async (id: number) => {
    await deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>ユーザー一覧表示</h1>
      <Input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Button onClick={handleCreate}>追加</Button>

      {users.map((user) => (
        <div key={user.id}>
          <p>{user.fullName}</p>

          <button onClick={() => handleUpdate(user.id)}>更新</button>
          <button onClick={() => handleDelete(user.id)}>削除 </button>
        </div>
      ))}
    </div>
  );
}
