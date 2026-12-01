
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  });

  const [error, setError] = useState("");

  function update(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit your enquiry. Please try again.",
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setForm({
      name: "",
      phone: "",
      email: "",
      course: "",
      message: "",
    });
    setError("");
  }

  if (submitted) {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={30} />
        </div>

        <h3 className="mt-4 text-2xl font-extrabold">
          Thank you, {form.name.split(" ")[0]}!
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your enquiry has been successfully submitted.
          Our team will get in touch with you soon.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="btn btn-outline mt-6"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor="name">Full name *</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={update}
            placeholder="Enter your full name"
            required
            maxLength={100}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-field">
          <label htmlFor="phone">Mobile number *</label>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={update}
            placeholder="10-digit mobile number"
            inputMode="numeric"
            maxLength={10}
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={update}
            placeholder="you@example.com"
            maxLength={254}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-field">
          <label htmlFor="course">Course of interest *</label>
          <select
            id="course"
            name="course"
            value={form.course}
            onChange={update}
            required
            disabled={isSubmitting}
          >
            <option value="">Select a course</option>
            <option>JEE Preparation</option>
            <option>NEET Preparation</option>
            <option>Foundation Course</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={update}
          placeholder="Tell us what you'd like to know..."
          maxLength={3000}
          disabled={isSubmitting}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      <button
        className="btn btn-primary w-full sm:w-fit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          "Sending Enquiry..."
        ) : (
          <>
            Submit Enquiry <Send size={16} />
          </>
        )}
      </button>

      <p className="text-xs text-slate-400">
        * Required fields. Your enquiry will be sent to our team.
      </p>
    </form>
  );
}
