"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailQueueEvents = exports.emailQueue = void 0;
const bullmq_1 = require("bullmq");
const redis_1 = require("./lib/redis");
exports.emailQueue = new bullmq_1.Queue('email-queue', { connection: redis_1.redisConnection });
// Queue Events (used for logging queue lifecycle events)
exports.emailQueueEvents = new bullmq_1.QueueEvents("email-queue", {
    connection: redis_1.redisConnection,
});
// Logging events from the queue
exports.emailQueueEvents.on("completed", ({ jobId }) => {
    console.log(`[email-queue] Job ${jobId} completed`);
});
exports.emailQueueEvents.on("failed", ({ jobId, failedReason }) => {
    console.error(`[email-queue] Job ${jobId} failed: ${failedReason}`);
});
