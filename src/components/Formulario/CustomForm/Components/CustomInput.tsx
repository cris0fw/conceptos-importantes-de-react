import { Controller, type Control, type FieldError } from "react-hook-form";
import type { FormValues } from "../../schemas/Indice";

interface Props {
  name: keyof FormValues;
  control: Control<FormValues>;
  label: string;
  type?: string;
  error?: FieldError;
}

const CustomInput = ({ name, control, label, type, error }: Props) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={name}
            type={type}
            {...field}
            className={`form-group ${error ? "is-invalid" : ""}`}
          />
        )}
      />

      {error && <p className="error">{error.message}</p>}
    </div>
  );
};

export default CustomInput;
