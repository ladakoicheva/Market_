import type { productI } from "../features/product/types";

export type typeReq = 'POST' | 'GET' | 'DELETE' | 'PATCH';
export type typeResponseGood<A> = { ok: true; data: A };
export type typeResponseBad = { ok: false; e: string };
export type typeResponseAPI<T> = typeResponseGood<T> | typeResponseBad;

export interface searchResult<T = productI> {
  products: T[];
  cursor: number;
  isNext: boolean;
}

export interface paginatedData<T = productI> {
  items: T[];
  cursor: number;
  isNext: boolean;
}
export type complaint = {
  text: string,
  id: number,
  userID: number,
  productID: number,
  status: complaintStatusE,
  user: {
    email: string,
    id:string
  }
}
export enum complaintStatusE{
  NEW = "NEW",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
}
