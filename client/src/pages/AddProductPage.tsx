import ProductForm from "../components/ProductForm/ProductForm";
import { AuthHock } from "../HOC/AuthHock";

 function AddProductPage() {
  return (
    <ProductForm isEdit={false} />
   )
  
  
}

export default AuthHock(AddProductPage)