import express from 'express'
import cors from 'cors'
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express'
import {serve} from "inngest/express"

import connectDB from './config/db.js';
import { functions, inngest } from './inngest/index.js';

const app = express();
const PORT = 3000;

await connectDB();

app.use(express.json());
app.use(cors());
app.use(clerkMiddleware())


app.get('/health' , (req,res) => {
    return res.status(200).json({
        message : "Server is Live"
    })
})
app.use('/api/inngest' , serve({client: inngest, functions}))

app.listen(PORT , () => {
    console.log(`Server Listening at https://localhost:${PORT}`);
})