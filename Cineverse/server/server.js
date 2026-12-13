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

// Health route
app.get('/health', (req, res) => {
    return res.status(200).json({
        message: 'Server is Live'
    });
});

// Clerk middleware
app.use(clerkMiddleware());

// Inngest route
app.use('/api/inngest', serve({
    client: inngest,
    functions
}));

// Connect MongoDB
let isConnected = false;

const connectDatabase = async () => {
    if (isConnected) {
        return;
    }

    await connectDB();
    isConnected = true;
};

// Local development
if (process.env.NODE_ENV !== 'production') {
    connectDatabase()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running at http://localhost:${PORT}`);
            });
        })
        .catch((error) => {
            console.error('Database connection failed:', error);
            process.exit(1);
        });
}

// Export for Vercel
export default app;