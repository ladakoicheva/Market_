import { type CategoriesE } from "../../redux/product/types"

export interface productFormValues {
  image ? :File|null
  name: string,
  category:  CategoriesE| string,
  price: number,
  inStock: boolean,
  userID?: number
};