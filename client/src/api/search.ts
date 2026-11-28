import { apiRequest } from "./apiRequest";
import type { searchResult } from "./apiTypes";
import { baseUrl } from "../config";


const reqLink = `${baseUrl}/search`;



export const getProductsByCategoryForSearch = async (params: Record<string, any>) => {
  return apiRequest<searchResult>({ url: 'category', method: 'GET', params, baseUrl: reqLink });
}

export const getAllProductsForSearch = async (params: Record<string, any>) => {
  return apiRequest<searchResult>({ url: '', method:'GET',  params, baseUrl:reqLink });
}
