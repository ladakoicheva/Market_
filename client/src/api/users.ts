import type { AuthResponse } from "../redux/user/types";
import type { productI } from "../redux/product/types";
import { apiRequest } from "./apiRequest";
import type { SignInValues } from "../components/Header/RegisterDialog/SignInForm/schema";
import type { SignUpValuesI } from "../components/Header/RegisterDialog/SignUpForm/schema";
import { baseUrl } from "../config";


const reqLink = `${baseUrl}/users`;




export const registerUser = async (formData: SignUpValuesI) => {
  const data = await apiRequest<AuthResponse, SignUpValuesI>({ url: 'register', method: 'POST', body: formData, baseUrl: reqLink });
  return data
}


export const loginUser = async (formData: SignInValues) => {
  const data = await apiRequest<AuthResponse, SignInValues>({ url: 'login', method: 'POST', body: formData, baseUrl: reqLink });
  return data
}

export const logout = async () => {

  const data = await apiRequest<null>({ url: 'logout', method: 'GET', baseUrl: reqLink });

  return data
}


export const authorize = async () => {

  const data = await apiRequest<AuthResponse>({ url: 'me', method: 'GET', baseUrl: reqLink });

  return data
}

export const getUserProducts = async (id: number) => {
  const data = await apiRequest<productI[]>({ url: 'me/products/' + id, method: 'GET', baseUrl: reqLink });
  return data;
}