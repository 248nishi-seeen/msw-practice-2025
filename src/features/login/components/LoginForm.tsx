import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, LoginSchema } from "../schemas/loginSchema";

import { Box, Button, TextField, Typography } from "@mui/material";
import { usePostLogin } from "@/api/generated";

export const LoginForm = () => {
  const loginMutation = usePostLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginSchema) => {
    loginMutation.mutate({ data: data });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        width={300}
        margin={20}
      >
        <TextField
          label="Email"
          type="email"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Password"
          type="password"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? "loading..." : "login"}
        </Button>

        {loginMutation.isSuccess && (
          <Typography color="success.main">login success</Typography>
        )}

        {loginMutation.isError && (
          <Typography color="error">login failed</Typography>
        )}
      </Box>
    </form>
  );
};
