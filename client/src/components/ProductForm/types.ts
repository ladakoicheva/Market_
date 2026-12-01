import { type CategoriesE } from "../../features/product/types"

export interface productFormValues {
  image ? :File|null
  name: string,
  category:  CategoriesE| string,
  price: number,
  inStock: boolean,
  userID: number
};