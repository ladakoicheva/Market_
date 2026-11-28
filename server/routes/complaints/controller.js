import { createComplaintDB, getComplaintsDB } from "../../dbSQL/models/complaints.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { getSuccessReq } from "../../utils/responseHelpers.js";

export const createComplaint = (sendAllAdminsComplaint) => asyncHandler(async (req, res) => {

  const complaint = req.body;
 
  const result = await createComplaintDB(complaint);

  sendAllAdminsComplaint(result.data);
 
  return res.status(201).json(getSuccessReq(result.data));
});

export const getComplaints = asyncHandler(async (req, res) => {


  const result = await getComplaintsDB();
  return res.status(200).json(getSuccessReq(result.data));
});
