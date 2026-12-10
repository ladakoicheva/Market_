import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ComplaintsStateI } from "./types";
import { createComplaint, getComplaints } from "../../api/complaints";
import type { complaint, complaintStatusE, typeResponseBad, typeResponseGood } from "../../api/types";
import type { AppDispatch, RootState } from "../../redux/store";
import { getSuccessReq, getErrorReq } from "../../helpers/responseHelpers";
import { UserRole } from "../user/types";
import type { ComplaintMessage } from "./types";
import { getChatClient } from "../../api/complaints";
import { sendMessageClient } from "../../api/complaints";

// id,email,isOpen

const initialState: ComplaintsStateI = {
  complaints: [],
  messages: {
    // 'complainID': {
    //   client : [], seller : [], admin : []
    // },
    // 'complainID2': {
    //   client : [], seller : [], admin : []
    // },
  },
  complaintID: 0,
  email: '',
  isOpen:false,
};

// export enum UserRole {
//   USER = 'user',
//   ADMIN = 'admin',
//   CLIENT = 'client',
//   SELLER = 'seller'
// }

const complaintsSlice = createSlice({
  name: "complaints",
  initialState,
  reducers: {
    closeChat: (state) => {
      state.complaintID = 0;
      state.email = '';
      state.isOpen = false
    },
    openChat: (state, action: PayloadAction<{complaintID:number,email:string,isOpen:boolean}>) => {
      state.complaintID = action.payload.complaintID;
      state.email = action.payload.email;
      state.isOpen = true
    },

    updateCreateComplaint: (state, action: PayloadAction<complaint>) => {
      state.complaints.push(action.payload);
    },
    updateGetComplaints: (state, action: PayloadAction<complaint[]>) => {
      state.complaints = action.payload;
    },

    updateStatusChange: (state, action: PayloadAction<{ complaintID: number, status: complaintStatusE }>) => {

      const itemTochange = state.complaints.find((c) => c.id === action.payload.complaintID);
      if (itemTochange == undefined) return;
      itemTochange.status = action.payload.status
    },


    updateMessages: (state, action: PayloadAction<{ id: number, role: UserRole, messages: ComplaintMessage[] | ComplaintMessage }>) => {
      const { id, role, messages } = action.payload;
      state.messages[id] ??= {
        [UserRole.ADMIN]: [],
        [UserRole.CLIENT]: [],
        [UserRole.SELLER]: [],
      };

      if (Array.isArray(messages)) {
        state.messages[id][role] = messages;
      } else {
        state.messages[id][role].push(messages);
      }
    }

  },
})


export const createComplaintMessage = createAsyncThunk<
  void,
  ComplaintMessage,
  { dispatch: AppDispatch; rejectValue: typeResponseBad; state: RootState }
>("complaints/createComplaintsMessages", async (message, { rejectWithValue, dispatch, getState }) => {
  const res = await sendMessageClient(message);
  const { user } = getState().user
  if (!res.ok) {
    rejectWithValue(getErrorReq(res.e))
  } else {
    dispatch(updateMessages({ id: message.complaintID, role: UserRole.CLIENT, messages: res.data }))
  };

})


export const getComplaintsMessages = createAsyncThunk<
  void,
  number,
  { dispatch: AppDispatch; rejectValue: typeResponseBad; state: RootState }
>("complaints/getComplaintsMessages", async (complaintID, { rejectWithValue, dispatch, getState }) => {
  const res = await getChatClient(complaintID);
  const { user } = getState().user
  if (!res.ok) {
    rejectWithValue(getErrorReq(res.e))
  } else {
    dispatch(updateMessages({ id: complaintID, role: UserRole.CLIENT, messages: res.data }))
  };

})

export const getComplaintsData = createAsyncThunk<
  typeResponseGood<complaint[]>,
  void,
  { dispatch: AppDispatch; rejectValue: typeResponseBad }
>("complaints/getComplaints", async (_, { rejectWithValue, dispatch }) => {
  const res = await getComplaints();

  if (!res.ok) {
    return rejectWithValue(res);
  }
  dispatch(updateGetComplaints(res.data))
  return getSuccessReq(res.data);
});




export const createComplaintData = createAsyncThunk<
  typeResponseGood<complaint>,
  Pick<complaint, "text" | "userID" | "productID">,
  { dispatch: AppDispatch; rejectValue: typeResponseBad }
>("complaints/createComplaint", async (newComplaint, { rejectWithValue }) => {
  const res = await createComplaint(newComplaint);


  if (!res.ok) {
    return rejectWithValue(res);
  }
  //  dispatch(updateCreateComplaint(res.data))
  return getSuccessReq(res.data);
});

export default complaintsSlice.reducer;
export const {
  updateStatusChange,
  updateCreateComplaint,
  updateGetComplaints,
  updateMessages,
  openChat,
  closeChat,
} = complaintsSlice.actions;
