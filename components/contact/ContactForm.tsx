"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { CONTACT_SUBJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        setMessage("Your message has been sent! We will reply within 24 hours.");
        reset();
      } else {
        throw new Error(result.message);
      }
    } catch {
      setStatus("error");
      setMessage("Failed to send message. Please try again or call us directly.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-card p-8">
      <div className="mb-7">
        <span className="section-label">Get In Touch</span>
        <h2 className="font-display text-3xl font-bold text-navy mt-2">Send Us a Message</h2>
        <div className="gold-divider mt-3" />
      </div>

      {/* Success Message */}
      {status === "success" && (
        <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
          <p className="text-green-700 text-sm">{message}</p>
        </div>
      )}

      {/* Error Message */}
      {status === "error" && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <p className="text-red-700 text-sm">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Name + Email */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">
              Full Name <span className="text-gold">*</span>
            </label>
            <input
              {...register("name")}
              type="text"
              placeholder="Your full name"
              className={cn("input-style", errors.name && "border-red-400 focus:border-red-400")}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">
              Email Address <span className="text-gold">*</span>
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="your@email.com"
              className={cn("input-style", errors.email && "border-red-400 focus:border-red-400")}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        {/* Phone + Subject */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">Phone Number</label>
            <input
              {...register("phone")}
              type="tel"
              placeholder="07XX XXX XXX"
              className="input-style"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">
              Subject <span className="text-gold">*</span>
            </label>
            <select
              {...register("subject")}
              className={cn("input-style", errors.subject && "border-red-400 focus:border-red-400")}
            >
              <option value="">Select a subject…</option>
              {CONTACT_SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-semibold text-navy mb-1.5">
            Message <span className="text-gold">*</span>
          </label>
          <textarea
            {...register("message")}
            rows={5}
            placeholder="Tell us about your photography needs…"
            className={cn("input-style resize-none", errors.message && "border-red-400 focus:border-red-400")}
          />
          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            "btn-primary w-full justify-center py-4 text-base",
            status === "loading" && "opacity-70 cursor-not-allowed"
          )}
        >
          {status === "loading" ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
