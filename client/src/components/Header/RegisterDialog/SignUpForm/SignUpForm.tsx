import { Formik, Form } from "formik";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import schema, { type SignUpValuesI } from "./schema";
import { useAppDispatch } from "@/redux/hooks";
import { registerUserData } from "@/redux/user/userSlice";
import { changeModeSignIn } from "@/redux/user/userSlice";
import {
  Card,
  CardContent,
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

interface Props extends React.ComponentProps<"div"> {
  closeModal: () => void;
}



export default function SignUpForm({
  className,
  closeModal,
  ...props
}: Props ) {
  const dispatch = useAppDispatch();

  const initialValues: SignUpValuesI = {
    email: '',
    password: '',
    confirmPassword: '',
  };

  const registerUser = async (values: SignUpValuesI, { resetForm }: { resetForm: () => void }) => {
    const action = await dispatch(registerUserData(values));
    if (action.payload?.ok) {
      resetForm();
      closeModal();
    } else {
      console.error("Registration error:", action.payload?.e );
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={registerUser}
    >
    {({ errors, touched, getFieldProps }) => (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your Account</CardTitle>
        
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
                  className="auth-input auth-input-dark"
                  id="password"
                  type="password"
                  placeholder="password"
                  aria-invalid={Boolean(touched.password && errors.password)}
                />
                <FieldError>
                  {touched.password ? errors.password : undefined}
                </FieldError>
                  </Field>
                    <Field data-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                </div>
                <Input
                  {...getFieldProps("confirmPassword")}
                  className="auth-input"
                  id="confirmPassword"
                  type="password"
                  placeholder="confirm password"
                  aria-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}
                />
                <FieldError>
                  {touched.confirmPassword ? errors.confirmPassword : undefined}
                </FieldError>
              </Field>
              <Field>
              
                <Button type="submit">Sign Up</Button>
                <FieldDescription className="text-center">
                  Already have an account? <span onClick={()=>dispatch(changeModeSignIn())}>Sign in</span>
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
  );
}