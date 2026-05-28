import { useGetUsers, User } from "@/api/generated";


// react query と openapi.yamlをorvalを使用して npx orval で自動生成したものを使用して実装（初めから使用しやすい状態で生成されるため自分でhooksを生成してwrapする必要がない。react queryを使用しているためuseState()の記述も省略できる。）
export default function UsersPage() {
  const { data, isLoading, error } = useGetUsers({
    query: {},
  });

  if (isLoading) {
    return <p>loading...</p>;
  }

  if (error) {
    return <p>error</p>;
  }

  console.log({
    data,
    isLoading,
    error,
  });
  return (
    <div>
      {(data as unknown as User[])?.map((user) => (
        <div key={user.id}>
          <p>{user.fullName}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}
