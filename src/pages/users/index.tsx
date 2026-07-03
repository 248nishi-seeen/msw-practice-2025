import {
  useDeleteUsersId,
  useGetUsers,
  usePostUsers,
  usePutUsersId,
} from "@/api/generated";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  Divider,
} from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserSchema, userSchema } from "@/features/login/schemas/userSchema";
import { User } from "@/api/generated.schemas";
import { useState } from "react";

export default function UsersPage() {
  const queryClient = useQueryClient();

  // 取得
  const { data, isLoading, error } = useGetUsers();

  // 追加
  const mutation = usePostUsers({
    mutation: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ["/users"],
        });

        await queryClient.refetchQueries({
          queryKey: ["/users"],
        });
      },
    },
  });

  // 削除
  const deleteMutation = useDeleteUsersId({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["/users"],
        });
      },
    },
  });

  // 更新するための編集用state
  const [editingId, setEditingId] = useState<number | null>(null);

  const [editForm, setEditForm] = useState({
    fullName: "",
    email: "",
  });

  // 更新
  const updateMutation = usePutUsersId({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["/users"],
        });
      },
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = (form) => {
    console.log("FORM:", form);

    mutation.mutate({
      data: form,
    });
  };

  if (isLoading) {
    return (
      <Box p={3}>
        <Typography>loading...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography color="error">error</Typography>
      </Box>
    );
  }

  return (
    <Box p={3}>
      {/* CREATE FORM */}
      <Paper elevation={3} sx={{ p: 3, mb: 4, maxWidth: 400 }}>
        <Typography variant="h6" mb={2}>
          Create User
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Full Name"
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            {...register("fullName")}
            fullWidth
          />

          <TextField
            label="Email"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register("email")}
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "creating..." : "create"}
          </Button>
        </form>
      </Paper>

      <Divider sx={{ mb: 3 }} />

      {/* LIST */}
      <Stack spacing={2}>
        {(data as unknown as User[])?.map((user) => (
          <Paper key={user.id} sx={{ p: 2 }}>
            {editingId === user.id ? (
              <>
                <TextField
                  label="Full Name"
                  value={editForm.fullName}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      fullName: e.target.value,
                    })
                  }
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <TextField
                  label="Email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      email: e.target.value,
                    })
                  }
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    onClick={() => {
                      updateMutation.mutate({
                        id: user.id,
                        data: editForm,
                      });

                      setEditingId(null);
                    }}
                  >
                    save
                  </Button>

                  <Button
                    color="inherit"
                    onClick={() => {
                      setEditingId(null);
                    }}
                  >
                    cancel
                  </Button>
                </Stack>
              </>
            ) : (
              <>
                <Typography fontWeight="bold">{user.fullName}</Typography>

                <Typography color="text.secondary">{user.email}</Typography>

                <Stack direction="row" spacing={1}>
                  <Button
                    onClick={() => {
                      setEditingId(user.id);

                      setEditForm({
                        fullName: user.fullName ?? "",
                        email: user.email ?? "",
                      });
                    }}
                  >
                    update
                  </Button>

                  <Button
                    color="error"
                    onClick={() =>
                      deleteMutation.mutate({
                        id: user.id,
                      })
                    }
                  >
                    delete
                  </Button>
                </Stack>
              </>
            )}
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
