import express from 'express';
import dotenv from 'dotenv';
import { emailQueue } from './queue';
import { EmailJob } from './types';
import cors from "cors";

dotenv.config();


const app = express();
app.use(cors({
    origin: "http://localhost:5173",  // your React app URL
    methods: "GET,POST,PUT,DELETE",
    credentials: true
}));
app.use(express.json());

app.post('/send-email', async (req, res) => {
    try {
        const payload = req.body as EmailJob;
        console.log("mail payload:", payload)

        if (!payload.emails || !payload.subject) {
            return res.status(400).json({ ok: false, message: 'to and subject are required' });
        }

        const job = await emailQueue.add('send-email', payload, {
            attempts: 3,
            backoff: { type: 'exponential', delay: 2000 },
            removeOnComplete: true,
            removeOnFail: false,

        })
        return res.json({ ok: true, jobId: job.id });
    } catch (error) {
        return res.status(500).json({ ok: false, message: 'internal error' });
    }
})

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));