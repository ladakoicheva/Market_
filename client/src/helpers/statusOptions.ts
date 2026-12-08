import { complaintStatusE } from "../api/types";


export const STATUS_OPTIONS: { status: complaintStatusE; label: string; color:string }[] = [
  { status: complaintStatusE.NEW, label: "NEW" ,color:'green'},
  { status: complaintStatusE.IN_PROGRESS, label: "IN PROGRESS", color: 'yellow' },
  { status: complaintStatusE.DONE, label: "DONE", color: 'red'},

];

export const STATUS_VALUES = {

  [complaintStatusE.NEW]: "NEW",
  [complaintStatusE.IN_PROGRESS]: "IN PROGRESS",
  [complaintStatusE.DONE]: "DONE",

}