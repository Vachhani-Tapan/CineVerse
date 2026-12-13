
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express';
import { serve } from 'inngest/express';

import connectDB from './config/db.js';
import { functions, inngest } from './inngest/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Health Check
app.get('/health', (req, res) => {
    return res.status(200).json({
        message: 'Server is Live',
        status: 'OK'
    });
});

// MongoDB Connection Middleware
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('Database Connection Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});

// Clerk Middleware
app.use(clerkMiddleware());

// Inngest Endpoint
app.use('/api/inngest', serve({
    client: inngest,
    functions
}));

// Local Development
if (process.env.NODE_ENV !== 'production') {
    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running at http://localhost:${PORT}`);
            });
        })
        .catch((error) => {
            console.error('MongoDB Connection Failed:', error);
            process.exit(1);
        });
}

// Vercel Deployment
export default app;
