export enum CategoriesE  {
  ELECTRONICS = "electronics",
  CLOUTHING = 'clouthing',
  FOOD ="food",

}

export type category = {text:CategoriesE}


  

export interface productI {
  imageType:string|null,
  name: string,
  category:  CategoriesE | string,
  price: number,
  id: number,
  userID: number|null;
  inStock: boolean;
 
}

export type DeleteProductParams = Pick<productI, "id" | "imageType">;
export type DeleteProductHandler = (id: DeleteProductParams["id"], imageType: DeleteProductParams["imageType"]) => Promise<void> | void;

export interface stateI {
  editProduct:{isEdit:boolean,product:productI}
  products: productI[];
  categories:category[]
}