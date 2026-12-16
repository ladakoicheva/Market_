import { Formik, Form, Field, ErrorMessage } from "formik";
import Button from "../Button/Button";
import { useState } from "react";
import Switches from "../Switch";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { createProductOneData } from "../../redux/product/productSlice";
import type { productFormValues } from "./types";
import { useNavigate } from "react-router";
import ErrorIcon from "../../icons/ErrorIcon";
import Select from "../Select/Select";
import FileInput from "../FileInput";
import CategOptions from "../CategOptions";
import type { CategoriesE } from "@/redux/product/types";




export default function ProductForm() {
  
  const [backError] = useState(''); //!
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const id = useAppSelector((s) => s.user.user?.id)

 
  const initialValues: productFormValues= 
  {
  image: null,
  name: "",
  category: "",
  price: 0,
  inStock: false,
  userID : id !
  };

 
  const sendData = async (formValues:productFormValues,{ resetForm }: { resetForm: () => void }) => {
    const action = await dispatch(createProductOneData(formValues));
    if (action.payload?.ok) {
      resetForm()
      navigate('/myProducts')
    } else {
      console.error('Failed to create product:', action.payload?.e );
    }

  }
  return (
    <Formik
      initialValues={initialValues}
      // validationSchema={schema}
      onSubmit={sendData}
    >
      {({ errors, touched, handleSubmit, values,setFieldValue }) => (
        
        <Form>

          <label htmlFor="image">Image</label>
          
          <div>
            <FileInput changeField={(file: File | null) => setFieldValue("image", file)}
              />
          </div>
          


          <label htmlFor="name">Name</label>
          <div>
            <Field
              aria-invalid={(touched.name && !!errors.name) || !!backError}
              id="name"
              type="name"
              name="name"
              placeholder="name"
            />
          </div>
     
          {touched.name && errors.name && (
            <div>
              <ErrorIcon />
              <ErrorMessage name="name" />
            </div>
          )}

          <label htmlFor="category">Category</label>
          <div>
            <Select onChange={(value:CategoriesE) => setFieldValue("category", value)}
              value={values.category} options={<CategOptions />}
              label="Categories"
            />
          </div>
          
          {touched.category && errors.category && (
            <div>
              <ErrorIcon />
              <ErrorMessage name="category" />
            </div>
          )}
          <label htmlFor="price">Price</label>
          <div>
            <Field 
              type="number"
              aria-invalid={(touched.price && !!errors.price) || !!backError}
              id="price"
              name="price"
              placeholder="Price"
            />
             
          </div>
          
          {touched.category && errors.category && (
            <div>
              <ErrorIcon />
              <ErrorMessage name="password" />
            </div>
          )}

          {backError && (
            <div>
              <ErrorIcon />
              {backError}
            </div>
          )}
          <label htmlFor="inStock">inStock</label>
     
            
          <div>
            <Switches
              
              name="inStock"
              id = "inStock"
            />
            </div>
           
             <Button
            style={{background:'pink'}}
            onClick={handleSubmit}
            text="Add"
            isAsync={true}
          />
        </Form>
      )}
    </Formik>
  );
}