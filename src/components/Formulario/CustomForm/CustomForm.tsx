import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import CustomInput from "./Components/CustomInput";
import { type FormValues, schema } from "../schemas/Indice";

export const CustomForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CustomInput
        name="name"
        control={control}
        label="username"
        type="text"
        error={errors.name}
      />

      <CustomInput
        name="email"
        control={control}
        label="email"
        type="text"
        error={errors.email}
      />
      <CustomInput
        name="password"
        control={control}
        label="password"
        type="text"
        error={errors.password}
      />
      <CustomInput
        name="confirmPassword"
        control={control}
        label="confirmPassword"
        type="text"
        error={errors.confirmPassword}
      />
    </form>
  );
};
