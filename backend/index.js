import express from 'express';
import cors from 'cors';
// import cookieParser from 'cookie-paser'

import authRouter from './routes/auth.route.js';
import userRouter from './routes/user.route.js';
import {connectDB} from './lib/db.js';

const app = express();

app.use(cors());
app.use(express.json());
// app.use(cookieParser());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);


connectDB().then(() => {
    try {
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.error("Error starting server", error);
    }
});

