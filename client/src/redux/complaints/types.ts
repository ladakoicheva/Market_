import type { complaint } from "../../api/types";
import type { UserRole } from "../user/types";

export type NewComplaint = Pick<complaint, "text" | "userID" | "productID">;

export type ComplaintStatusUpdate = {
  complaintID: complaint["id"];
  status: complaint["status"];
};

export interface ComplaintsStateI {
  complaints: complaint[];
  messages: {
    [key:number]: {
      [UserRole.CLIENT]: ComplaintMessage[],
      [UserRole.SELLER]: ComplaintMessage[],
      [UserRole.ADMIN]: ComplaintMessage[]
    }
  },
  complaintID: number,
  email: string,
  isOpen: boolean,
  type: UserRole | null,

}

export interface ComplaintMessage {
  message: string;
  complaintID: number;
  userID: number;
  date: number; 
  isAdmin?: boolean;
  type:UserRole
}

export interface ComplaintMessagesPayload<T extends ComplaintMessage | ComplaintMessage[] = ComplaintMessage | ComplaintMessage[]> {
  type: UserRole;
  message: T;
  complaintID: number;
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