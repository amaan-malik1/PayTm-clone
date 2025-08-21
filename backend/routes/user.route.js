import express from "express";
import { bulkUserFilter, updateInfo } from "../controllers/user.controller.js";
const router = express.Router();

router.put('/updateData', updateInfo);
router.get('/bulk-user', bulkUserFilter);


export default router;