import ProductForm from "../../components/ProductForm/ProductForm";
import { AuthHock } from "../../hocks/AuthHock";

 function AddProductPage() {
  return (
    <div>
    <ProductForm/>
    </div>
  
  )
  
  
}

export default AuthHock(AddProductPage)