import { Queue, QueueEvents } from 'bullmq';
import { redisConnection } from './lib/redis';
export const emailQueue = new Queue('email-queue', { connection: redisConnection });

// Queue Events (used for logging queue lifecycle events)
export const emailQueueEvents = new QueueEvents("email-queue", {
  connection: redisConnection,
});

// Logging events from the queue
emailQueueEvents.on("completed", ({ jobId }) => {
  console.log(`[email-queue] Job ${jobId} completed`);
});

emailQueueEvents.on("failed", ({ jobId, failedReason }) => {
  console.error(`[email-queue] Job ${jobId} failed: ${failedReason}`);
});
