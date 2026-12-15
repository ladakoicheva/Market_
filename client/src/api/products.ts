import type { DeleteProductParams, productI } from "../redux/product/types";
import { apiRequest } from "./apiRequest";
import type { category } from "../redux/product/types";
import type { searchResult, typeResponseAPI } from "./types";
import type { productFormValues } from "../components/ProductForm/types";
import { uploadFile } from "./upload";
import { getOnlyExtention } from "../helpers/image";
import { baseUrl } from "../config";
import { getErrorReq } from "../helpers/responseHelpers";


const reqLink = `${baseUrl}/products`;


//! products all

export const getCategories = async () => {
  const data = await apiRequest<category[]>({ url: 'categories', method: 'GET', baseUrl: reqLink });
  return data;
}


export const getAllProducts = async (params: Record<string, any>) => {
  console.log(7)
  const data = await apiRequest<searchResult>({ url: '', method: 'GET', params, baseUrl: reqLink });
  return data
}

export const getProductsByCategory = async (params: Record<string, any>) => {
  const data = await apiRequest<searchResult>({ url: 'categories/products', method: 'GET', params, baseUrl: reqLink });
  return data;
}




//!product one


export const deleteProductOne = async({ id, imageType }: DeleteProductParams) => {
  const data = await apiRequest<productI, Pick<DeleteProductParams, "imageType">>({ url: String(id), method: 'DELETE', baseUrl: reqLink, body: { imageType } });
  return data
}



export const createProductOne = async (formValues: productFormValues): Promise<typeResponseAPI<productI>> => { //! change image more correctly

  const productData = { ...formValues, imageType: getOnlyExtention(formValues.image?.type || null) };
  //productData.typeImage = productData.image.type;
  const image = productData.image
  delete productData.image

  const response = await apiRequest<productI, productFormValues>({ url: '', method: 'POST', body: productData, baseUrl: reqLink });
  if (!response.ok) return getErrorReq('failed to add product')
  const id = response.data.id;

  if (!image) return response
  const url = await uploadFile(image as File, id);
  if (!url.ok) return getErrorReq('failed to load img')

  return response
}


export const editProductOne = async (product: productI) => {
  const data = await apiRequest<productI, productI>({ url: String(product.id), method: 'PATCH', body: product, baseUrl: reqLink });
  return data;
}



export const getProductOne = async (id: number) => {
  console.log(6)
  const data = await apiRequest<productI>({ url: String(id), method: 'GET', baseUrl: reqLink });
  return data
}