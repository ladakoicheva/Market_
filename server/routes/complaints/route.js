import { Router } from "express";
import { createComplaint, getComplaints } from "./controller.js";

export const createComplaintsRouter = (sendAllAdminsComplaint) => {
  const router = Router();
  router.post('/', createComplaint(sendAllAdminsComplaint));
  router.get('/', getComplaints);
  
  return router;

} 