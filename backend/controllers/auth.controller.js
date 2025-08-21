import { userModel } from '../model/User.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
dotenv.config();

//singup 
export const signup = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        if (!username || !email || !password) {
            return res.status(401).json({ message: "All fields are required" });
        }

        //password check
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be 8 char" });
        }

        // email check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        //check the user present or not
        const userExisted = await userModel.findOne(email);
        if (userExisted) {
            return res.status(400).json({ message: "Email already existed, Please use a different email." });
        }

        const newUser = await userModel.create({
            username,
            email,
            password
        });

        const payload = { userId: newUser._id };    // this userId must be same as the decode time userID

        const token = jwt.sign(payload, process.env.JWT_SECRET_PASS);

        res.cookie('jwt', token, {
            maxAge: 1 * 24 * 60 * 60 * 1000,     // expiry time in milisec
            httpOnly: true,
            sameSite: "None",
            secure: process.env.NODE_ENV == "production"
        });

        res.status(401).json({
            success: true,
            user: newUser
        })

    } catch (error) {
        console.log("Error in signUp controller: ", error);
        res.json({
            message: "Internal server error in signup"
        })
    }
}

//login 
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const userCheck = await userModel.findOne({ email });
        if (!userCheck) {
            return res.status(400).json({ message: "Check the credentials" });
        }

        const isPassValid = await bcrypt.compare(password, userCheck.password);
        if (!isPassValid) {
            return res.status(400).json({ message: "Inavlid email or password" })
        }

        const payload = { userId: userCheck._id };
        const token = jwt.sign(payload, process.env.JWT_SECRET_PASS);

        res.cookie('jwt', token, {
            maxAge: 1 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "Node",
            secure: process.env.NODE_ENV === "production"
        });

        res.status(200).json({
            success: true,
            user: userCheck

        })
    } catch (error) {
        console.log("Error in login controller: ", error);
        res.json({
            success: false,
            message: "Internal server error in login controller"
        });
    }
}

//logout endpoint 
export const logout = async (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            sameSite: "None",
            secure: process.env.NODE_ENV === "production"
        });
        res.json({
            success: true,
            message: "Logout successful"
        });
    } catch (error) {
        console.error("Error during logout:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

