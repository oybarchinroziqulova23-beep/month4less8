import express from 'express';
import { config } from 'dotenv';
import { connectDB } from './config/db.js';
config();

import userRouter from './router/user.routes.js';
import errorHandle from './utils/error-handle.js';

const app = express();
const PORT = +process.env.PORT || 3000;

app.use(express.json());

await connectDB();

app.use('/user', userRouter);

app.use(errorHandle);

app.listen(PORT, () => console.log('Server running on port', PORT));
