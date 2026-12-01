import { Router } from "express";
import { createComplaint, getComplaints, changeStatusComplaint } from "./controller.js";



// export const createComplaintsRouter = () => {
const router = Router();
// sendAllAdminsComplai
router.post('/', createComplaint);
router.get('/', getComplaints);
router.patch('/', changeStatusComplaint)

export default router;

// } 