import type { EmailPayload } from "../types/email";

export async function sendEmails(payload: EmailPayload){
    console.log("service payload:", payload)
    const res = await fetch(`http://localhost:3000/send-email`, {
        method:"POST",
        headers: {
             "Content-Type": "application/json",
        },
        body:JSON.stringify(payload)
    })   
  return res.json();
}