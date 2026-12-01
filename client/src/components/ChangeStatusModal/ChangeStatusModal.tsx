import { complaintStatusE } from "../../api/types";

type Props = {
  updateStatus: (newStatus: complaintStatusE, id?: number) => Promise<void>;
};

const STATUS_OPTIONS: { status: complaintStatusE; label: string }[] = [
  { status: complaintStatusE.NEW, label: "NEW" },
  { status: complaintStatusE.DONE, label: "DONE" },
  { status: complaintStatusE.IN_PROGRESS, label: "IN PROGRESS" },
];

export default function ChangeStatusModal({ updateStatus }: Props) {
  return (
    <div>
      {STATUS_OPTIONS.map(({ status, label }) => (
        <button key={status} type="button" onClick={() => updateStatus(status)}>
          {label}
        </button>
      ))}
    </div>
  );
}