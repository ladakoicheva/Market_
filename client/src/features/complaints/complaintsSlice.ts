import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ComplaintsStateI } from "./types";
import { createComplaint, getComplaints } from "../../api/complaints";
import type { complaint, typeResponseBad, typeResponseGood } from "../../api/types";
import type { AppDispatch } from "../../redux/store";
import { getSuccessReq } from "../../helpers/responseHelpers";

const initialState: ComplaintsStateI = {
  complaints: [],
};

const complaintsSlice = createSlice({
  name: "complaints",
  initialState,
  reducers: {

    updateCreateComplaint: (state, action: PayloadAction<complaint>) => {
      state.complaints.push(action.payload);
    },
    updateGetComplaints: (state, action: PayloadAction<complaint[]>) => {
      state.complaints = action.payload;
    },

    reset: () => initialState

  },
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
>("complaints/createComplaint", async (newComplaint, {rejectWithValue }) => {
  const res = await createComplaint(newComplaint);


  if (!res.ok) {
    return rejectWithValue(res);
  }
  //  dispatch(updateCreateComplaint(res.data))
  return getSuccessReq(res.data);
});

export default complaintsSlice.reducer;
export const {
  reset,
  updateCreateComplaint,
  updateGetComplaints,

} = complaintsSlice.actions;
