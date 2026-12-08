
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
app.use(clerkMiddleware());

app.get('/health', (req, res) => {
    return res.status(200).json({
        message: 'Server is Live'
    });
});

app.use('/api/inngest', serve({
    client: inngest,
    functions
}));

// Local development
if (process.env.NODE_ENV !== 'production') {
    connectDB()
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

// Vercel deployment
export default app;
