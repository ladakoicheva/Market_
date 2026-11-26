import { Router } from "express";
import { createComplaint } from "./controller.js";

export const complaintsRouter = Router();

complaintsRouter.patch('/', createComplaint);
// complaintRouter.get('/',)
