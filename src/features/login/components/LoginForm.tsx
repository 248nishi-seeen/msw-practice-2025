import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, LoginSchema } from "../schemas/loginSchema";

import { useLoginMutation } from "../hooks/useLoginMutation";
import { Box, Button, TextField, Typography } from "@mui/material";

export const LoginForm = () => {
  const mutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginSchema) => {
    mutation.mutate(data);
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

        <Button type="submit" variant="contained" disabled={mutation.isPending}>
          {mutation.isPending ? "loading..." : "login"}
        </Button>

        {mutation.isSuccess && (
          <Typography color="success.main">login success</Typography>
        )}

        {mutation.isError && (
          <Typography color="error">login failed</Typography>
        )}
      </Box>
    </form>

  );
};
