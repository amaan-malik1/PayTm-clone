import express from 'express';
import protectRoute from '../middleware/protectRoute.js';
import { signup, login, logout } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', protectRoute, logout);
router.post('/me', (req, res) => {
    res.json({
        message: "Authentication data retrived",
        user: req.user
    });
});


export default router;