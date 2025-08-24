"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

import Button from "~/components/ui/button";
import Input from "~/components/ui/input";

import { useLoginMutation } from "~/hooks/login.mutation";
import styles from "~/styles/components/auth/login-form.module.scss";

const schema = z.object({
  phone: z
    .string()
    .startsWith("09", "Phone number must start with 09")
    .regex(/^[0-9]{11}$/, "Phone number must be 11 digits")
    .transform(Number),
});

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const loginMutation = useLoginMutation();

  const onSubmit = async (_data: z.infer<typeof schema>) => {
    loginMutation.mutate();
  };

  return (
    <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
      <Input
        placeholder="09123456789"
        label="Phone Number"
        inputMode="numeric"
        type="number"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Button
        type="submit"
        size="sm"
        variant="ghost"
        disabled={loginMutation.isPending}
      >
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
