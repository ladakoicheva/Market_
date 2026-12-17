import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ComplaintsStateI, ComplaintMessage, ComplaintMessagesPayload, ComplaintStatusUpdate, NewComplaint } from "./types";
import { createComplaint, getComplaints } from "../../api/complaints";
import type { complaint, typeResponseBad, typeResponseGood } from "../../api/types";
import type { AppDispatch, RootState } from "../../redux/store";
import { getSuccessReq, getErrorReq } from "../../helpers/responseHelpers";
import { UserRole } from "../user/types";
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
  isOpen: false,
  type: null,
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
      state.isOpen = false;
      state.type = null
    },
    openChat: (state, action: PayloadAction<{complaintID:number,email:string,isOpen:boolean,type:UserRole}>) => {
      state.complaintID = action.payload.complaintID;
      state.email = action.payload.email;
      state.isOpen = true;
      state.type = action.payload.type
    },

    updateCreateComplaint: (state, action: PayloadAction<complaint>) => {
      state.complaints.push(action.payload);
    },
    updateGetComplaints: (state, action: PayloadAction<complaint[]>) => {
      state.complaints = action.payload;
    },

    updateStatusChange: (state, action: PayloadAction<ComplaintStatusUpdate>) => {

      const itemTochange = state.complaints.find((c) => c.id === action.payload.complaintID);
      if (itemTochange == undefined) return;
      itemTochange.status = action.payload.status
    },


    updateMessages: (state, action: PayloadAction<ComplaintMessagesPayload>) => {
      
    
      const { type, message,complaintID } = action.payload;
      // { id: message.complaintID, role: UserRole.CLIENT, messages: message.message }
      
      state.messages[complaintID] ??= {
        [UserRole.ADMIN]: [],
        [UserRole.CLIENT]: [],
        [UserRole.SELLER]: [],
      };

      if (Array.isArray(message)) {
    
 
        state.messages[complaintID][type] = message;
      } else {
        state.messages[complaintID][type].push(message);
      }
    }

  },
})


export const createComplaintMessage = createAsyncThunk<
  void,
  ComplaintMessage,
  { dispatch: AppDispatch; rejectValue: typeResponseBad; state: RootState }
  >("complaints/createComplaintsMessages", async ( message , { rejectWithValue, dispatch }) => {

    const res = await sendMessageClient(message,message.type);
    //const { user } = getState().user
    if (!res.ok) rejectWithValue(getErrorReq(res.e))
    else if (message.type == UserRole.ADMIN ) dispatch(updateMessages({ complaintID: message.complaintID, type: res.data.type, message: res.data }))
    // } else {
    //   dispatch(updateMessages({ id: message.complaintID, role: UserRole.CLIENT, messages: res.data }))
    // };

  })


export const getComplaintsMessages = createAsyncThunk<
  void,
  number,
  { dispatch: AppDispatch; rejectValue: typeResponseBad; state: RootState }
  >("complaints/getComplaintsMessages", async (complaintID, { rejectWithValue, dispatch, getState }) => {
  
    const { type } = getState().complaints
    if (!type) return;
    const res = await getChatClient({ complaintID, type });
    
    
  
  if (!res.ok) {
    rejectWithValue(getErrorReq(res.e))
  } else {
    dispatch(updateMessages({ complaintID, type, message: res.data }))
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
  NewComplaint,
  { dispatch: AppDispatch; rejectValue: typeResponseBad }
>("complaints/createComplaint", async (newComplaint, { rejectWithValue }) => {
  const res = await createComplaint(newComplaint);
 

  if (!res.ok) {
    return rejectWithValue(res);
  }
  // message: string;
  // complaintID: number;
  // userID: number;
  // date: number;
  // isAdmin ?: boolean;
  // const message = { message: 'How can I help you', complaintID: res.data.id, userID : res.data.userID ,date:Date.now(),isAdmin:true} as ComplaintMessage
  // dispatch(createComplaintMessage(message))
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
