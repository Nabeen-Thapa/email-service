import nodemailer from 'nodemailer';
import dotenv from 'dotenv';


dotenv.config();


const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});


export async function sendMail({ to, subject, text }: { to: string; subject: string; text?: string; }) {
    const info = await transporter.sendMail({
        from: process.env.FROM_EMAIL,
        to,
        subject,
        text,
    });
    return info;
}