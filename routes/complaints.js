import { Router } from "express";
import * as complaintsController from "../controllers/complaintsController.js";

const router = Router();

// Serve the homepage
router.get('/', (req, res) => {
  res.sendFile('index.html', { root: 'public' });
});

// Handle submission of a new complaint
router.post('/submit', complaintsController.submitComplaint);

// Handle admin login with password
router.post('/admin', complaintsController.handleAdminLogin);

// Display list of complaints to admin
router.get('/admin', complaintsController.viewComplaints);

export default router;
