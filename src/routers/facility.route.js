import express from 'express';

import { createFacility } from '../controllers/facilitiy.controller.js';
import upload from '../config/multer.config.js';

const router = express.Router();

router.post('/facilities', upload.single('facility_image'), createFacility);

export default router;
