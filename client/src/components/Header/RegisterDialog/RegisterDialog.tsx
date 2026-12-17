import {
  Dialog,
  DialogContent,
  DialogHeader,
} from "@/components/ui/dialog";
import { useState } from "react";
import SignUpForm from "./SignUpForm/SignUpForm";
import { Button } from "../../ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logoutUserData } from "@/redux/user/userSlice";
import { ModeType } from "@/redux/user/types";
import SignInForm from "./SignInForm/SignInForm";


export default function Modal() {
  const { user, mode } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch()
  const [open, setOpen] = useState(false);
  const isSignIn = mode === ModeType.SIGN_IN;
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
            <SignInForm closeModal={closeModal} />
            : <SignUpForm closeModal={closeModal} />
          }
     
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}
