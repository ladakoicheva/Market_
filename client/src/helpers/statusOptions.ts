import { complaintStatusE } from "../api/types";


export const STATUS_OPTIONS: { status: complaintStatusE; label: string }[] = [
  { status: complaintStatusE.NEW, label: "NEW" },
  { status: complaintStatusE.IN_PROGRESS, label: "IN PROGRESS" },
  { status: complaintStatusE.DONE, label: "DONE" },

];

export const STATUS_VALUES = {

  [complaintStatusE.NEW]: "NEW",
  [complaintStatusE.IN_PROGRESS]: "IN PROGRESS",
  [complaintStatusE.DONE]: "DONE",

}