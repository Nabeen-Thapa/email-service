"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const queue_1 = require("./queue");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.post('/send-email', async (req, res) => {
    try {
        const payload = req.body;
        if (!payload.to || !payload.subject) {
            return res.status(400).json({ ok: false, message: 'to and subject are required' });
        }
        const job = await queue_1.emailQueue.add('send-email', payload, {
            attempts: 3,
            backoff: { type: 'exponential', delay: 2000 },
            removeOnComplete: true,
            removeOnFail: false,
        });
        return res.json({ ok: true, jobId: job.id });
    }
    catch (error) {
        return res.status(500).json({ ok: false, message: 'internal error' });
    }
});
const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
