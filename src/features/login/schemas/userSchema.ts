import { z } from "zod";

export const userSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1, "氏名を入力してください"),
});

export type UserSchema = z.infer<typeof userSchema>;
