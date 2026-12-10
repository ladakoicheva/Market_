import ProductForm from "../../components/ProductForm/ProductForm";
import { AuthHock } from "../../HOC/AuthHock";

 function AddProductPage() {
  return (
    <div>
    <ProductForm/>
    </div>
  
  )
  
  
}

export default AuthHock(AddProductPage)