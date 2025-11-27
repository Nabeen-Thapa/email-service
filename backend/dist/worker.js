"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailWorker = void 0;
const bullmq_1 = require("bullmq");
const dotenv_1 = __importDefault(require("dotenv"));
const redis_1 = require("./lib/redis");
const mailer_1 = require("./mailer");
dotenv_1.default.config();
// Worker to actually process jobs
exports.emailWorker = new bullmq_1.Worker("email-queue", async (job) => {
    console.log(`Processing job ${job.id}`);
    const { to, subject, text, html } = job.data;
    await (0, mailer_1.sendMail)({ to, subject, text, html });
    console.log(`Email sent successfully for job ${job.id}`);
}, {
    connection: redis_1.redisConnection,
    concurrency: 5,
});
// Worker events
exports.emailWorker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed: ${err.message}`);
});
exports.emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
});
