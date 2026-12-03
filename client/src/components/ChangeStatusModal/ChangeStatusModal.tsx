import { complaintStatusE } from "../../api/types";
import { STATUS_OPTIONS } from "../../helpers/statusOptions";
type Props = {
  updateStatus: (newStatus: complaintStatusE, id?: number) => Promise<void>;
};



export default function ChangeStatusModal({ updateStatus }: Props) {
  return (
    <div>
      {STATUS_OPTIONS.map(({ status, label }) => (<>
        <button key={status} type="button" onClick={() => updateStatus(status)}>
          {label}
        </button>
        <br /></>
      ))}
    </div>
  );
}