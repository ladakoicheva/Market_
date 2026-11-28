import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ComplaintsStateI } from "./types";
import { createComplaint, getComplaints } from "../../api/complaints";
import type { complaint } from "../../api/apiTypes";
import type { AppDispatch } from "../../redux/store";


interface ComplaintThunkError {
  ok: false;
  e?: string;
}

const initialState: ComplaintsStateI = {
  complaints: [],
};

const complaintsSlice = createSlice({
  name: "complaints",
  initialState,
  reducers: {
  
    addComplaintToList: (state, action: PayloadAction<complaint>) => {
      state.complaints.push(action.payload);
    },
    setComplaints: (state, action: PayloadAction<complaint[]>) => {
      state.complaints = action.payload;
    },
 
  },
})

export const getComplaintsData = createAsyncThunk<
  complaint[],
  void,
  { dispatch: AppDispatch; rejectValue: ComplaintThunkError }
>("complaints/getAll", async (_, { rejectWithValue,dispatch }) => {
  const res = await getComplaints();

  if (!res.ok) {
    return rejectWithValue({ ok: false, e: res.e });
  }
  dispatch(setComplaints(res.data))
  return res.data;
});

export const createComplaintData = createAsyncThunk<
  { ok: boolean, data: complaint },
  complaint,
  { dispatch: AppDispatch; rejectValue: ComplaintThunkError }
>("complaints/create", async (newComplaint, { dispatch,rejectWithValue }) => {
  const res = await createComplaint(newComplaint);
 

  if (!res.ok) {
    return rejectWithValue({ ok: false, e: res.e });
  }
//  dispatch(addComplaintToList(res.data))
  return { ok: true, data: res.data };
});

export default complaintsSlice.reducer;
export const {
 
  addComplaintToList,
  setComplaints,

} = complaintsSlice.actions;
