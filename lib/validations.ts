import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

export const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(9, "Please enter a valid phone number"),
  sessionType: z.string().min(1, "Please select a session type"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a preferred time"),
  location: z.string().min(3, "Please enter a location"),
  guests: z.string().optional(),
  notes: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type BookingFormValues = z.infer<typeof bookingSchema>;
