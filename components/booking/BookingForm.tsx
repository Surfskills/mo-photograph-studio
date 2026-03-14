"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, ChevronLeft, CheckCircle2, Calendar, Send, AlertCircle } from "lucide-react";
import { bookingSchema, type BookingFormValues } from "@/lib/validations";
import { SESSION_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TIME_OPTIONS = ["8:00 AM – 10:00 AM", "10:00 AM – 12:00 PM", "12:00 PM – 2:00 PM", "2:00 PM – 4:00 PM", "4:00 PM – 6:00 PM", "Flexible"];
const STEPS = ["Session Details", "Personal Info", "Review & Book"];

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({ resolver: zodResolver(bookingSchema) });

  const values = watch();

  const nextStep = async () => {
    const fields: Array<keyof BookingFormValues>[] = [
      ["sessionType", "date", "time", "location"],
      ["name", "email", "phone"],
    ];
    const valid = await trigger(fields[step]);
    if (valid) setStep((s) => s + 1);
  };

  const onSubmit = async (data: BookingFormValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        setStatusMsg("Booking request sent! We will confirm within 24 hours.");
        reset();
        setStep(0);
      } else throw new Error(result.message);
    } catch {
      setStatus("error");
      setStatusMsg("Submission failed. Please try again or call us directly.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden">
      {/* Step Progress */}
      <div className="bg-navy-deep p-6">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300",
                i < step ? "bg-gold text-navy-deep" :
                i === step ? "bg-gold text-navy-deep ring-4 ring-gold/30" :
                "bg-white/10 text-white/40"
              )}>
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={cn(
                "text-xs font-semibold hidden sm:block",
                i === step ? "text-gold" : i < step ? "text-gold/70" : "text-white/40"
              )}>
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div className={cn("w-8 sm:w-16 h-px mx-2 transition-colors", i < step ? "bg-gold" : "bg-white/20")} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-8">
        {/* Success */}
        {status === "success" && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="font-display text-2xl font-bold text-navy mb-3">Booking Request Sent!</h3>
            <p className="text-charcoal/65 mb-6">{statusMsg}</p>
            <button onClick={() => setStatus("idle")} className="btn-primary">
              Book Another Session
            </button>
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{statusMsg}</p>
          </div>
        )}

        {status !== "success" && (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Step 1 — Session Details */}
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy mb-1">Session Details</h3>
                  <p className="text-charcoal/55 text-sm">Tell us about the session you need.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Session Type <span className="text-gold">*</span></label>
                    <select {...register("sessionType")} className={cn("input-style", errors.sessionType && "border-red-400")}>
                      <option value="">Select session type…</option>
                      {SESSION_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.sessionType && <p className="text-red-500 text-xs mt-1">{errors.sessionType.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Preferred Date <span className="text-gold">*</span></label>
                    <input {...register("date")} type="date" className={cn("input-style", errors.date && "border-red-400")}
                      min={new Date().toISOString().split("T")[0]} />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Preferred Time <span className="text-gold">*</span></label>
                    <select {...register("time")} className={cn("input-style", errors.time && "border-red-400")}>
                      <option value="">Select time slot…</option>
                      {TIME_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Location / Venue <span className="text-gold">*</span></label>
                    <input {...register("location")} type="text" placeholder="e.g. Uhuru Park, Nairobi CBD…"
                      className={cn("input-style", errors.location && "border-red-400")} />
                    {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 — Personal Info */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy mb-1">Personal Information</h3>
                  <p className="text-charcoal/55 text-sm">How can we reach you to confirm?</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-1.5">Full Name <span className="text-gold">*</span></label>
                    <input {...register("name")} type="text" placeholder="Your full name"
                      className={cn("input-style", errors.name && "border-red-400")} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Email <span className="text-gold">*</span></label>
                    <input {...register("email")} type="email" placeholder="your@email.com"
                      className={cn("input-style", errors.email && "border-red-400")} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Phone <span className="text-gold">*</span></label>
                    <input {...register("phone")} type="tel" placeholder="07XX XXX XXX"
                      className={cn("input-style", errors.phone && "border-red-400")} />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-1.5">Number of People (optional)</label>
                    <input {...register("guests")} type="text" placeholder="e.g. 2 people, family of 5…"
                      className="input-style" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 — Review */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-navy mb-1">Review Your Booking</h3>
                  <p className="text-charcoal/55 text-sm">Please confirm the details below before submitting.</p>
                </div>
                <div className="bg-offwhite rounded-xl p-5 space-y-3">
                  {[
                    { label: "Session Type", value: values.sessionType },
                    { label: "Date", value: values.date },
                    { label: "Time", value: values.time },
                    { label: "Location", value: values.location },
                    { label: "Name", value: values.name },
                    { label: "Email", value: values.email },
                    { label: "Phone", value: values.phone },
                    { label: "Guests", value: values.guests || "Not specified" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-4 py-2 border-b border-gray-100 last:border-0">
                      <span className="text-xs font-bebas text-gold tracking-widest">{label}</span>
                      <span className="text-sm text-navy font-medium text-right">{value}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">Additional Notes</label>
                  <textarea {...register("notes")} rows={3}
                    placeholder="Any special requests or additional information…"
                    className="input-style resize-none" />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
              {step > 0 ? (
                <button type="button" onClick={() => setStep((s) => s - 1)}
                  className="btn-outline-gold">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : <div />}

              {step < 2 ? (
                <button type="button" onClick={nextStep} className="btn-primary">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button type="submit" disabled={status === "loading"}
                  className={cn("btn-primary", status === "loading" && "opacity-70 cursor-not-allowed")}>
                  {status === "loading" ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting…
                    </>
                  ) : (
                    <><Send className="w-4 h-4" /> Confirm Booking</>
                  )}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
