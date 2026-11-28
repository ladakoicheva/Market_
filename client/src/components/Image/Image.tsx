import { useState } from 'react'
import style from './Image.module.css'
import { baseUrl } from '../../config'

type props = {
  id: number,
  type:string|null,
}

export default function Image({ id, type }:props) {
  const [isError, setIsError] = useState(false)
  const rightImg = `${baseUrl}/uploads/${id}.${type}`;
  const src = isError ? '/noImg.jpg' : rightImg
  return (
    
    <div className={style.imageWrap}><img src={src} alt="img" className={ style.image} onError={()=>setIsError(true)} /></div>
   
  )
}
