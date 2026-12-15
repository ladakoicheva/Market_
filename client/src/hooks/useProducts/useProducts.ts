import { useCallback, useEffect } from "react";
import { debounce } from "../../helpers/debounce";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { useReducer } from "react";
import type { props, stateI, ReturnI } from "./types";
import { ActionTypes } from "./types";
import { setUrlForProducts } from "./helpers";
import { reducer } from './logic';
import { deleteProductOneData } from "../../redux/product/productSlice";


const limit = 10;



const initialState = {
  data: {
    items: [],
    cursor: 0,
    isNext: true,
  },
  searchData: {
    items: [],
    cursor: 0,
    isNext: true,
  },
};


export const useProducts = <T extends {id?:number}>({ getProductsAll, getProductsSearch, category }: props<T>): ReturnI<T> => {

  const { search } = useAppSelector((s) => s.search);
  const [state, dispatch] = useReducer(reducer<T >, initialState as stateI<T>);
  const dispatchRedux = useAppDispatch()

  const isSearch = search.trim() !== '';
  const { data, searchData } = state;
  const products = isSearch ? searchData : data
  const isMore = isSearch ? searchData.isNext : data.isNext;

  const getProducts = async () => {
    const params = { cursor: data.cursor, limit } as Record<string, any>
    if (category) params.category = category

    const res = await getProductsAll(params);

    if (res.ok) dispatch({ type: ActionTypes.GET_PRODUCTS, payload: res.data })
  };
  const getProductsBySearchDB = useCallback(debounce((query) => handleSearch(query)), []);
  const getNext = isSearch
    ? () => handleSearch(search, ActionTypes.GET_NEXT_SEARCH, searchData.cursor)
    : getProducts;
  const handleSearch = async (v: string, type = ActionTypes.GET_SEARCH, cursor = 0) => {
    if (!getProductsSearch) return


    const query = { limit, cursor, search: v, category }
    const res = await getProductsSearch(query)
    if (res.ok) dispatch({ type, payload: res.data })
  };
  const deleteProduct = async (id: number,imageType:string|null) => {
    const action = await dispatchRedux(deleteProductOneData({ id, imageType }));
    if (action.payload?.ok) dispatch({ type: ActionTypes.DELETE_PRODUCT, payload: id });
    else console.error('Failed to delete product:', action.payload?.e);
  }

  useEffect(() => { getProducts() }, []);
  useEffect(() => { getProductsBySearchDB(search) }, [search])
  useEffect(() => {
    const cursor = search ? searchData.cursor : data.cursor;
    setUrlForProducts(cursor, search)
  }, [data.cursor, searchData.cursor, search]);


  return {
    products,
    isMore,
    deleteProduct,
    getNext,
    getProductsBySearchDB,

  }
}




