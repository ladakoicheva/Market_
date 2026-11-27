import type { complaint } from '../../api/apiTypes';
import style from './ComplaintCard.module.css';

type Props = {
  complaint: complaint;
};

export default function ComplaintCard({ complaint }: Props) {
  return (
    <article className={style.card}>
      <h2>Complaint #{complaint.id}</h2>
      <p>{complaint.text}</p>
      <p>Status: {complaint.status}</p>
      <p>User ID: {complaint.userID}</p>
      <p>Product ID: {complaint.productID}</p>
    </article>
  );
}
