import { Router } from "express";
import {
  createComplaint,
  getComplaints,
  changeStatusComplaint,
  createMessageClient,
  getMessagesClient,
} from "./controller.js";



// export const createComplaintsRouter = () => {
const router = Router();
// sendAllAdminsComplai
router.post('/', createComplaint);
router.get('/', getComplaints);
router.patch('/', changeStatusComplaint)
router.post('/messages', createMessageClient);
router.get('/messages/:complaintID', getMessagesClient);//чат клиент

export default router;

// } 