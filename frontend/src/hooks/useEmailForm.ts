import { useState } from "react";
import type { FormEvent } from "react";
import { sendEmails } from "../services/emailService";

export function useEmailForm() {
  const [emails, setEmails] = useState<string[]>([""]);
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [responseMsg, setResponseMsg] = useState<string>("");

  const handleEmailChange = (index: number, value: string) => {
    setEmails((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const addEmailField = () => setEmails((prev) => [...prev, ""]);

  const removeEmailField = (index: number) => {
    setEmails((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setResponseMsg("");

    try {
      const data = await sendEmails({
        emails,
        subject,
        message,
      });

      setResponseMsg(data.message || "Emails sent successfully");
    } catch (error) {
      setResponseMsg("Error sending emails");
    }

    setLoading(false);
  };

  return {
    emails,
    subject,
    message,
    loading,
    responseMsg,
    handleEmailChange,
    addEmailField,
    removeEmailField,
    handleSubmit,
    setSubject,
    setMessage,
  };
}
