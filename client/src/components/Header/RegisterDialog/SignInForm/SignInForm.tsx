import { cn } from "cn"
import { Formik, Form, type FormikHelpers } from "formik";
import { Button } from "@/components/ui/button";
import schema, { type SignInValues } from "./schema";
import { loginUserData } from "@/redux/user/userSlice";
import { useAppDispatch } from "@/redux/hooks";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { changeModeSignUp } from "@/redux/user/userSlice";


interface Props extends React.ComponentProps<"div"> {
  closeModal: () => void;
}


export  default function SignInForm({
  className,
  closeModal,
  ...props
}: Props ) {

  const [backError, setBackError] = useState('');
  const dispatch = useAppDispatch();
  const initialValues: SignInValues = {
    email: '',
    password: '',
  };

  const logIn = async (formData: SignInValues, { resetForm }: FormikHelpers<SignInValues>) => {
    setBackError('');
    const action = await dispatch(loginUserData(formData));
    if (action.payload?.ok) {
      resetForm();
      closeModal();
    } else {
      setBackError(action.payload?.e  ?? 'Login failed');
    }
  };


  return (
     <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={logIn}
    >
      {({ errors, touched, getFieldProps }) => (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your Email
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form noValidate>
            <FieldGroup>
             
              <Field data-invalid={Boolean(touched.email && errors.email)}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  {...getFieldProps("email")}
                  className="auth-input"
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  aria-invalid={Boolean(touched.email && errors.email)}
                />
                <FieldError>
                  {touched.email ? errors.email : undefined}
                </FieldError>
              </Field>
              <Field data-invalid={Boolean(touched.password && errors.password)}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  {...getFieldProps("password")}
                  className="auth-input"
                  id="password"
                  type="password"
                  placeholder="password"
                  aria-invalid={Boolean(touched.password && errors.password)}
                />
                <FieldError>
                  {touched.password ? errors.password : undefined}
                </FieldError>
              </Field>
              <Field>
                <FieldError>{backError || undefined}</FieldError>
                <Button type="submit">Sign In</Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <span onClick={()=>dispatch(changeModeSignUp())}>Sign up</span>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </Form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
        </div>
        
         )}
      </Formik>
  )
}
