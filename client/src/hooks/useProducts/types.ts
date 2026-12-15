import type { paginatedData, searchResult, typeResponseAPI } from "../../api/types";
import type { DeleteProductHandler } from "../../redux/product/types";


export enum ActionTypes {
  GET_PRODUCTS = 'get_products',
  GET_SEARCH = 'get_search',
  GET_NEXT_SEARCH = 'get_next_search',
  DELETE_PRODUCT = 'delete_product'
}



export type props<T> = {
  getProductsAll: (params: Record<string, any>) => Promise<typeResponseAPI<searchResult<T>>>,
  getProductsSearch?: ((query: Record<string, any>) => Promise<typeResponseAPI<searchResult<T>>>),
  category?: string,

}
export interface ReturnI<T> {
  products: paginatedData<T>,
  isMore: boolean,
  getNext: () => Promise<void>,
  getProductsBySearchDB: (query: string) => Promise<Promise<void>>,
  deleteProduct: (...args: Parameters<DeleteProductHandler>) => Promise<void>
}

// products,
//     isMore,
//     getNext,
//     getProductsBySearchDB,

export interface stateI<T> {
  data: paginatedData<T>
  searchData: paginatedData<T>
}