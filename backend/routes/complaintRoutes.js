import express from 'express';
import {
  createComplaint,
  getMyComplaints,
  getComplaints,
  updateComplaintStatus,
  getAnalytics,
  deleteComplaint
} from '../controllers/complaintController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createComplaint)
  .get(protect, admin, getComplaints); // Only admin can see all

router.route('/analytics').get(protect, admin, getAnalytics);

router.route('/my').get(protect, getMyComplaints);

router.route('/:id').delete(protect, deleteComplaint);

router.route('/:id/status').put(protect, admin, updateComplaintStatus);

export default router;
