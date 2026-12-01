import { apiRequest } from "./apiRequest";
import { baseUrl } from "../config";

const reqLink = `${baseUrl}/up`;





export const uploadFile = async (image: File,id:number) => {
  const data = await apiRequest<'', File>({ url: 'upload', method: 'POST', body: image, baseUrl: reqLink, contentType: image.type, params: { id } });
      
  return data;
}
