import { complaintStatusE } from "../api/types";



export const STATUS_VALUES = {

  [complaintStatusE.NEW]: { text: "NEW", color: 'green', status: complaintStatusE.NEW },
  [complaintStatusE.IN_PROGRESS]: { text: "IN PROGRESS", color: '#946000', status: complaintStatusE.IN_PROGRESS},
  [complaintStatusE.DONE]: { text: "DONE", color: 'red', status: complaintStatusE.DONE },

}