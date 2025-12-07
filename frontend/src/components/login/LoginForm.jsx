import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { DialogComponent } from "@/components/dialog/Dialog";
import { Button } from "@/components/ui/button";
import InputHookForm from "@/components/form/input/InputHookForm";
import PasswordHookForm from "@/components/form/password/PasswordHookForm";

import { loginDefaultValue, loginSchema } from "./login.schema";

export default function LoginForm(props) {
  const { open, setOpen } = props;
  const formAttributes = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
    resolver: yupResolver(loginSchema),
    defaultValues: loginDefaultValue,
  });
  const onSubmit = (data) => {
    console.log(data);
    console.log(formAttributes);
  };
  return (
    <DialogComponent title="Login" open={open} setOpen={setOpen}>
      <FormProvider {...formAttributes}>
        <form onSubmit={formAttributes.handleSubmit(onSubmit)}>
          <InputHookForm name="email" label="Email" placeholder="User email" />
          <PasswordHookForm
            name="password"
            label="Password"
            placeholder="Password"
          />
          <Button className="cursor-pointer">Login</Button>
        </form>
      </FormProvider>
    </DialogComponent>
  );
}
