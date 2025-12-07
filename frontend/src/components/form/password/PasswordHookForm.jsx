import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
export default function PasswordHookForm(props) {
  const { label, name, placeholder } = props;
  const [isShowPassword, setIsShowPassword] = useState(false);
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="relative">
      <div>{label}</div>
      <Input
        type={isShowPassword ? "text" : "password"}
        placeholder={placeholder}
        {...register(name)}
      />
      <div
        className="absolute top-7 right-2 cursor-pointer"
        onClick={() => setIsShowPassword(!isShowPassword)}
      >
        {isShowPassword ? <Eye /> : <EyeOff />}
      </div>
      {errors && <span>{errors.name?.message}</span>}
    </div>
  );
}
