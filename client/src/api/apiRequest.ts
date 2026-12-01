
import { getQuery } from "./utils/getQuery";
import type { typeReq, typeResponseAPI } from "./types";
import { getBodyData } from "../helpers/getBodyData";
import { getErrorReq, getSuccessReq } from "../helpers/responseHelpers";



export interface ApiRequestOptions<T> {
  url?: string;
  method?: typeReq;
  baseUrl: string;
  body?: null | T;
  params?: Record<string, string | number | boolean | null | undefined>;
  contentType?: string;
}


export const apiRequest = async <Response, T = undefined>({
  url = '',
  method = 'GET',
  baseUrl,
  body,
  params,
  contentType = 'application/json',
}: ApiRequestOptions<T>): Promise<typeResponseAPI<Response>> => {
  try {
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {
      'Content-Type': contentType,
    };
    if (token) headers.Authorization = ` ${token}`
    const query = params ? '?' + getQuery(params) : ''
    const bodyData = getBodyData(body, contentType);

    const response = await fetch(`${baseUrl}/${url}${query}`, {
      method,
      headers,
      body: bodyData
    });


    const res = await response.json();
    if (!response.ok || !res.ok) {
      return getErrorReq(res.e ?? `Request failed with status ${response.status}`);
    }

    return getSuccessReq(res.data)
  } catch (e) {
    return getErrorReq(e)
  }
} 
