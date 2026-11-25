import { apiRequest } from "./apiRequest";

const baseUrl = import.meta.env.VITE_API_URL;
const reqLink = `${baseUrl}/up`;





export const upload = async (image: File,id:number) => {
  const data = await apiRequest<'', File>({ url: 'upload', method: 'POST', body: image, baseUrl: reqLink, contentType: image.type, params: { id } });
      
  return data;
}

