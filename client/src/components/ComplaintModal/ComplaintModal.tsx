import { useMemo, useState } from 'react';
import style from './ComplaintModal.module.css';
import type { productI } from '../../features/product/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { createComplaintData } from '../../features/complaints/complaintsSlice';



type props= {
  product: productI,
  close:()=>void,
}


export default function ComplaintModal({product,close}:props) {
  const [text, setText] = useState('');
  const { user } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch()
  const complaint = useMemo(() => {
    return {userID:user!.id!, productID : product.id,text}

  }, [user?.id, text, product.id])
  

  const sendComplaint =  async() => {
    const res = await dispatch(createComplaintData(complaint));
 
    if (res.payload?.ok) close();
    else console.error('Failed to send complaint:', res.payload?.e );
  }

  //  text VARCHAR(255) NOT NULL,
  //       id INT AUTO_INCREMENT PRIMARY KEY,
  //       userID INT NOT NULL,
  //       productID INT NOT NULL,
  //       status ENUM('NEW', 'IN_PROGRESS', 'DONE') DEFAULT 'NEW',
        

  return (
     <div className={style.blur}>
  
      <div className={style.modal}>
             <span className={style.close} onClick={close}>×</span>
      
        <textarea name="text" id="text" value={text} onChange={(e) => setText(e.target.value)}></textarea>
        <button type="button" onClick={sendComplaint}>Send</button>
      </div>
      
      
    </div>
  )
}
