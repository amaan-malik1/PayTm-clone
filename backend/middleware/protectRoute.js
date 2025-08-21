import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { userModel } from '../model/User.js';


dotenv.config();

const protectRoute = async (req, res, next) => {
    const token = req.cookies.jwt;

    try {
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Unauthorized - No token provided"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET_PASS)
        if (!decode) {
            return res.status(401).json({
                message: "Inavlid or token expired"
            })
        }

        const userPresent = await userModel.findById(decode.userId);
        if (!userPresent) {
            return res.status(401).json({
                message: "Unauthorized - User not found"
            })
        }

        req.user = userPresent;     //assigning into the DB

        next();
    } catch (error) {
        console.log("Error in authorizing/protectRoute middleware token: ", error);
        res.status(401).json({
            message: 'Internal server error'
        })
    }
}

export default protectRoute;