import { useState } from 'react'
import { baseUrl } from '../../config'

type props = {
  id: number,
  type:string|null,
  className?: string,
}

export default function Image({ id, type, className }:props) {
  const [isError, setIsError] = useState(false)
  const rightImg = `${baseUrl}/uploads/${id}.${type}`;
  const src = isError ? '/noImg.jpg' : rightImg
  return (
    
    <div className='flex justify-center'><img src={src} alt="img" className={className} onError={()=>setIsError(true)} /></div>
   
  )
}
