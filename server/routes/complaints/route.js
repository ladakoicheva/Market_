import { Router } from "express";
import {
  createComplaint,
  getComplaints,
  changeStatusComplaint,
  createMessageClient,
  getMessagesClient,
} from "./controller.js";




const router = Router();

router.post('/', createComplaint);
router.get('/', getComplaints);
router.patch('/', changeStatusComplaint)
router.post('/messages', createMessageClient);
router.get('/messages/:complaintID', getMessagesClient);//чат клиент

export default router;

