import type { complaint } from "../../api/types";
import type { UserRole } from "../user/types";

export interface ComplaintsStateI {
  complaints: complaint[];
  messages: {
    [key:number | string]: {
      [UserRole.CLIENT]: ComplaintMessage[],
      [UserRole.SELLER]: ComplaintMessage[],
      [UserRole.ADMIN]: ComplaintMessage[]
    }
  },
  complaintID: number,
  email: string,
  isOpen:boolean

}

export interface ComplaintMessage {
  message: string;
  complaintID: number;
  userID: number;
  date: number; 
  isAdmin?: boolean;
}

// {
//   message: "Спасибо, буду ждать решения",
//     complaintID: 1,
//       userID: 1,
//         date: Date.now(),
//           isAdmin: false
// },


// 'complainID': {
//   client : [], seller : [], admin : []
// }