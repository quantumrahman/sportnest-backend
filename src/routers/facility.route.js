import express from 'express';

import { createFacility } from '../controllers/facilitiy.controller.js';

const router = express.Router();

router.post('/facilities', createFacility);

export default router;
