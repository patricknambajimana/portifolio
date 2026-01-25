"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";

type ContactFormProps = {
  onToast: (message: string) => void;
};

export default function ContactForm({ onToast }: ContactFormProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_contact";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      onToast("Please fill all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      if (!serviceId || !templateId || !publicKey) {
        onToast("Email service not configured");
      } else {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            reply_to: formData.email,
            message: formData.message,
            to_name: "Patrick",
          },
          publicKey
        );
        onToast("Message sent! I'll reply soon.");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      onToast("Error sending message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="mt-6 space-y-3 border-t border-cyan-800/40 pt-6 sm:mt-8 sm:space-y-4 sm:pt-8">
      <div>
        <label htmlFor="name" className="mb-2 block text-xs font-semibold text-cyan-100 sm:text-sm">
          Your Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleFormChange}
          placeholder="Patrick"
          className="w-full rounded-lg border border-cyan-700/60 bg-cyan-900/30 px-3 py-2 text-xs text-cyan-100 placeholder-cyan-300/40 transition focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-semibold text-cyan-100 sm:text-sm">
          Your Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleFormChange}
          placeholder="your@email.com"
          className="w-full rounded-lg border border-cyan-700/60 bg-cyan-900/30 px-3 py-2 text-xs text-cyan-100 placeholder-cyan-300/40 transition focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-semibold text-cyan-100 sm:text-sm">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleFormChange}
          placeholder="Your message here..."
          rows={4}
          className="w-full resize-none rounded-lg border border-cyan-700/60 bg-cyan-900/30 px-3 py-2 text-xs text-cyan-100 placeholder-cyan-300/40 transition focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 sm:text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-900/50 transition hover:translate-y-[1px] hover:shadow-xl hover:shadow-cyan-900/50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-6 sm:text-sm"
      >
        <Send size={16} />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
