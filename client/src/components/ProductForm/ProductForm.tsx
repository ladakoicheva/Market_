import { Formik, Form } from "formik";
import { Button } from "../ui/button";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { createProductOneData } from "../../redux/product/productSlice";
import type { productFormValues } from "./types";
import { useNavigate } from "react-router";
import Select from "../Select";
import { Input } from "../ui/input";
import CategOptions from "./CategOptions";
import { FileUpload } from "./FileUpload";
import type { CategoriesE,  } from "@/redux/product/types";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch"



type props = {
  initialValues?: productFormValues ,
  saveEditProduct?: null |((newProduct:productFormValues)=>void),
  isEdit: boolean
}

export default function ProductForm({
  initialValues = {
    image: null,
    name: "",
    category: "",
    price: 0,
    inStock: false,

  },
  saveEditProduct = null,
  isEdit = false,

}:props) {

  const [backError] = useState(''); //!
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const id = useAppSelector((s) => s.user.user?.id)


  
  const sendData = async (formValues: productFormValues, { resetForm }: { resetForm: () => void }) => {
    const action = await dispatch(createProductOneData(formValues));
    console.log(formValues)
    if (action.payload?.ok) {
      resetForm()
      navigate('/myProducts')
    } else {
      console.error('Failed to create product:', action.payload?.e);
    }

  }
  return (
    <Formik
      initialValues={{ ...initialValues, userID: id! }}

      onSubmit={isEdit ? saveEditProduct! : sendData}
    >
      {({ errors, touched, values, setFieldValue, getFieldProps }) => (

        <Form className="container flex min-h-0 flex-1 flex-col self-center overflow-y-auto p-2" noValidate>
          <FieldGroup  className="flex-1" >
            <Field >
              <FieldLabel htmlFor="image">Image</FieldLabel>
              <FileUpload onFilesChange={(files) => {
                const file = files[0]?.file || null;
                setFieldValue("image", file);
              }}
                className='self-center'
              />

            </Field>

            <Field data-invalid={Boolean(touched.name && errors.name)}>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                {...getFieldProps("name")}
                className={isEdit ? "auth-input" : undefined}
                id="name"
                type="text"
                placeholder="name"
                aria-invalid={Boolean(touched.name && errors.name)}

              />
              <FieldError>
                {touched.name ? errors.name : undefined}
              </FieldError>
            </Field>

            <Field data-invalid={Boolean(touched.category && errors.category)}>
              <FieldLabel htmlFor="category">Category</FieldLabel>
              <Select onChange={(value: CategoriesE) => setFieldValue("category", value)}
                value={values.category} options={<CategOptions />}
                label="Categories"
                className={isEdit ? "auth-input" : "text-white data-placeholder:text-white"}
              />
              <FieldError>
                {touched.category ? errors.category : undefined}
              </FieldError>
            </Field>

            <Field data-invalid={Boolean(touched.price && errors.price)}>
              <FieldLabel htmlFor="price">Price</FieldLabel>
              <Input
                {...getFieldProps("price")}
                className={isEdit ? "auth-input" : undefined}
                id="price"
                type="number"
                placeholder="Price"
                aria-invalid={Boolean(touched.price && errors.price)}

              />
              <FieldError>
                {touched.price ? errors.price : undefined}
              </FieldError>
            </Field>

            <Field data-invalid={Boolean(touched.inStock && errors.inStock)}>
              <FieldLabel htmlFor="inStock">inStock</FieldLabel>
              <Switch
              name="inStock"
              id="inStock" 
              checked={values.inStock}
              onCheckedChange={(checked) => setFieldValue("inStock", checked)} />
              
            </Field>

            <Field>
              <FieldError>{backError || undefined}</FieldError>

            </Field>
            <Button type="submit" className={isEdit ? "mt-auto" : undefined} >{isEdit ? 'Save' : 'Add'}</Button>
          </FieldGroup>

        </Form>
      )}
    </Formik>
  );
}