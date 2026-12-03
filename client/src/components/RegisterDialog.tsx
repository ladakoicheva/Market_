import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,

} from "@/components/ui/dialog";
import { useState } from "react";
import SignInForm from "./SignInForm/SignInForm";
import SignUpForm from "./SignUpForm/SignUpForm";
import { Button } from "./ui/button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logoutUserData } from "@/features/user/userSlice";
import { ModeType } from "@/features/user/types";
import { changeModeSignIn,changeModeSignUp } from "@/features/user/userSlice";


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
          <DialogTitle>Welcome</DialogTitle>
          {isSignIn?
            <SignInForm closeModal={closeModal} />
            : <SignUpForm closeModal={closeModal} />
          }
      <DialogDescription>
           {isSignIn ? (
              <div>
                Do not have an Account? <span onClick={changeMode}>Sign Up</span>
              </div>
            ) : (
              <div>
                Already have an Account? <span onClick={changeMode}>Sign In</span>
              </div>
            )}
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}
