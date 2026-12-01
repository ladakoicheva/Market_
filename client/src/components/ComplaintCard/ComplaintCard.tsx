import type { complaint } from '../../api/types';
import style from './ComplaintCard.module.css';
import { useState } from 'react';
import ChangeStatusModal from '../ChangeStatusModal/ChangeStatusModal';
import { complaintStatusE } from '../../api/types';
import { changeStatusComplaint } from '../../api/complaints';

type Props = {
  complaint: complaint;
};

export default function ComplaintCard({ complaint }: Props) {
  const [isStatusChange, setIsStatusChange] = useState(false);

    const changeStatus = () => {
    setIsStatusChange(true)
    }

  
  const updateStatus = async(newStatus : complaintStatusE , id = complaint.id) => {
    await changeStatusComplaint(newStatus, id);
    setIsStatusChange(false)
  }
  return (<>
  
    {isStatusChange && <ChangeStatusModal updateStatus={ updateStatus } />}
    <article className={style.card}>
      <h2>Complaint #{complaint.id}</h2>
      <p>{complaint.text}</p>
      <p onClick={changeStatus}>Status: {complaint.status}</p>
      <p>User ID: {complaint.userID}</p>
      <p>Product ID: {complaint.productID}</p>
    </article>
  
  </>
   
  );
}
