import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { useState } from "react";
import SignUpForm from "./SignUpForm/SignUpForm";
import { Button } from "./ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logoutUserData } from "@/features/user/userSlice";
import { ModeType } from "@/features/user/types";
import { changeModeSignIn, changeModeSignUp } from "@/features/user/userSlice";
import LoginForm from "./SignInForm/LoginForm";


export default function Modal() {
  const { user, mode } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch()
  const [open, setOpen] = useState(false);
  const isSignIn = mode === ModeType.SIGN_IN;
  const changeMode = () => isSignIn ? dispatch(changeModeSignUp()) : dispatch(changeModeSignIn());
  const closeModal = () => setOpen(false)
  
  if (user) {
    return (
      <Button variant="destructive" onClick={() => dispatch(logoutUserData())}>
        Log Out
      </Button>
    );
  }

 
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="default" onClick={() => setOpen(true)}>
        {mode}
      </Button>
    <DialogContent>
    <DialogHeader>
       
          {isSignIn?
            // <SignInForm closeModal={closeModal} />
            <LoginForm closeModal={closeModal} />
            : <SignUpForm closeModal={closeModal} />
          }
     
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}
