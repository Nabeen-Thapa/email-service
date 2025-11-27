import { Worker } from 'bullmq';
import dotenv from 'dotenv';
import { redisConnection } from './lib/redis';
import { sendMail } from './mailer';
 dotenv.config();

// Worker to actually process jobs
export const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    console.log(`Processing job ${job.id}`);
    const to = job.data.emails;
    const subject = job.data.subject;
    const text = job.data.message;
    await sendMail({ to, subject, text });
    console.log(`Email sent successfully for job ${job.id}`);
  },
  {
    connection: redisConnection,
    concurrency: 5, 
  }
);

// Worker events
emailWorker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed: ${err.message}`);
});

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});
