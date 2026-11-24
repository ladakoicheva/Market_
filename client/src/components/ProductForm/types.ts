import { CategoriesE } from "../../features/product/types"

export interface productFormValues {
  image:File|null|string
  name: string,
  category:  CategoriesE| string,
  price: number,
  inStock:boolean,
};