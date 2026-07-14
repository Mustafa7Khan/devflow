import { z } from "zod";

// Example of a shared validation schema
export const UserSignUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
});

export type UserSignUpInput = z.infer<typeof UserSignUpSchema>;

// Example of standard API response shapes
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
}