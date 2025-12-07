import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";
export default function InputHookForm(props) {
  const { label, name, placeholder } = props;
  const {
    register,
    formState: { errors },
  } = useFormContext();
  console.log(errors[name]);
  return (
    <>
      <div>{label}</div>
      <Input type="text" placeholder={placeholder} {...register(name)} />
      {errors[name] && <span>{errors[name]?.message}</span>}
    </>
  );
}
