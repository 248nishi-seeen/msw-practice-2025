// src/pages/index.tsx
import { useForm, SubmitHandler } from "react-hook-form";
import { Button, TextField, Box, Typography } from "@mui/material";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "2文字以上入力してください"),
});
type FormInputs = z.infer<typeof schema>;

export default function Home() {
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");
  // const [tasks, setTasks] = useState<any[] | null>(null);
  // const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setApiError("");
    setApiSuccess("");

    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = await res.json();
      setApiError(error.message || "送信に失敗しました");
      console.log("送信に失敗しました");
      return;
    }

    const result = await res.json();
    setApiSuccess(result.message || "送信成功！");

    // try {
    //   const res = await fetch("http://localhost:8000/tasks"); // 相対パスでリクエスト
    //   console.log("res:", res);

    //   if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    //   const data = await res.json();
    //   setTasks(data);
    //   setError(null);
    // } catch (err: any) {
    //   setError(err.message);
    //   setTasks(null);
    // }
  };

  return (
    <Box p={4}>
      <Typography variant="h4" mb={2}>
        MSW + RHF + MUI 練習
      </Typography>
      {/* <button onClick={onSubmit}>ボタン</button>
      {tasks && tasks?.map((v) => <p>{v.title}</p>)} */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="名前"
          fullWidth
          margin="normal"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        <Button type="submit" variant="contained" color="primary">
          送信
        </Button>
      </form>
      {apiError && <Typography color="error">{apiError}</Typography>}
      {apiSuccess && <Typography color="primary">{apiSuccess}</Typography>}
    </Box>
  );
}
