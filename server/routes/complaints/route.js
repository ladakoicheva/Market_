import { Router } from "express";
import { createComplaint, getComplaints } from "./controller.js";

export const complaintsRouter = Router();

complaintsRouter.post('/', createComplaint);
complaintsRouter.get('/', getComplaints);
