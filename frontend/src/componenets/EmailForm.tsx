import type { ChangeEvent } from "react";
import { useEmailForm } from "../hooks/useEmailForm";
import type { EmailFieldsProps } from "../types/email";

export default function EmailForm() {
  const {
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
  } = useEmailForm();

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg p-6 rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Send Email</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Email Fields (inline component) */}
        <EmailFields
          emails={emails}
          onChange={handleEmailChange}
          onAdd={addEmailField}
          onRemove={removeEmailField}
        />

        {/* Subject Field */}
        <SubjectField subject={subject} onChange={setSubject} />

        {/* Message Field */}
        <MessageField message={message} onChange={setMessage} />

        {/* Submit Button */}
        <SubmitButton loading={loading} />

        {responseMsg && (
          <p className="text-center text-blue-600 font-semibold mt-4">
            {responseMsg}
          </p>
        )}
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------
   Inline UI Components (same page but separated for readability)
------------------------------------------------------------------- */


function EmailFields({ emails, onChange, onAdd, onRemove }: EmailFieldsProps) {
  return (
    <div>
      <label className="font-semibold">Recipient Emails</label>

      {emails.map((email, index) => (
        <div key={index} className="flex gap-2 mt-2">
          <input
            type="email"
            className="w-full border p-2 rounded-md"
            placeholder="example@gmail.com"
            required
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onChange(index, e.target.value)
            }
          />

          {index !== 0 && (
            <button
              type="button"
              className="bg-red-500 text-white px-3 rounded-md"
              onClick={() => onRemove(index)}
            >
              -
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        className="mt-3 bg-blue-500 text-white px-4 py-1 rounded-md"
        onClick={onAdd}
      >
        + Add Email
      </button>
    </div>
  );
}

interface SubjectFieldProps {
  subject: string;
  onChange: (value: string) => void;
}

function SubjectField({ subject, onChange }: SubjectFieldProps) {
  return (
    <div>
      <label className="font-semibold">Subject</label>
      <input
        type="text"
        required
        value={subject}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className="w-full border p-2 rounded-md mt-2"
        placeholder="Enter email subject"
      />
    </div>
  );
}

interface MessageFieldProps {
  message: string;
  onChange: (value: string) => void;
}

function MessageField({ message, onChange }: MessageFieldProps) {
  return (
    <div>
      <label className="font-semibold">Message</label>
      <textarea
        required
        value={message}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          onChange(e.target.value)
        }
        className="w-full border p-2 rounded-md mt-2 h-32"
        placeholder="Write your message..."
      ></textarea>
    </div>
  );
}

function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <button
      disabled={loading}
      className="w-full bg-green-600 text-white py-2 rounded-md text-lg"
    >
      {loading ? "Sending..." : "Send Email"}
    </button>
  );
}
