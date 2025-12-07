import { useState } from "react";
import { DialogComponent } from "@/components/dialog/Dialog";
import { Button } from "@/components/ui/button";
import InputHookForm from "@/components/form/input/InputHookForm";
import PasswordHookForm from "@/components/form/password/PasswordHookForm";
import LoginForm from "@/components/login/LoginForm";

export default function HomePage() {
  const [open, setOpen] = useState(false);
  console.log("home");
  return (
    <>
      <div>Home Page</div>
      <Button onClick={() => setOpen(true)}>Login</Button>
      <LoginForm open={open} setOpen={setOpen} />
    </>
  );
}
