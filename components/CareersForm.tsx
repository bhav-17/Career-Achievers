
"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  Send,
  FilePlus2,
  Mail,
  Upload,
  FileText,
  X,
} from "lucide-react";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export default function CareersForm() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [resume, setResume] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    note: "",
  });

  function update(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function handleResumeChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) {
      setResume(null);
      return;
    }

    if (
      !file.name.toLowerCase().endsWith(".pdf") ||
      (file.type && file.type !== "application/pdf")
    ) {
      setError("Only PDF resumes are accepted.");
      setResume(null);
      e.target.value = "";
      return;
    }

    if (file.size === 0) {
      setError("The selected PDF is empty. Please choose another file.");
      setResume(null);
      e.target.value = "";
      return;
    }

    if (file.size > MAX_RESUME_SIZE) {
      setError("Your resume must not exceed 5 MB.");
      setResume(null);
      e.target.value = "";
      return;
    }

    setResume(file);
    setError("");
  }

  function removeResume() {
    setResume(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function resetForm() {
    setSent(false);
    setForm({
      name: "",
      email: "",
      role: "",
      note: "",
    });
    setResume(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const role = form.role;
    const note = form.note.trim();

    if (!name || !email || !role) {
      setError("Please complete all required fields.");
      return;
    }

    if (!resume) {
      setError("Please upload your resume in PDF format.");
      return;
    }

    if (resume.size > MAX_RESUME_SIZE) {
      setError("Your resume must not exceed 5 MB.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("role", role);
    formData.append("note", note);
    formData.append("resume", resume);

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/career-application", {
        method: "POST",
        body: formData,
      });

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          `Server error (${response.status}). Please try again.`,
        );
      }

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit your application.",
        );
      }

      setSent(true);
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

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={34} />
        </div>

        <h3 className="mt-5 text-xl font-extrabold">
          Application submitted successfully!
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Thank you for your interest in joining Career Achievers.
          Your application and resume have been successfully received.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
          <Mail
            size={21}
            className="mt-0.5 shrink-0 text-slate-600"
          />

          <div>
            <p className="text-sm font-bold text-slate-800">
              Check your inbox
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              A confirmation email will be sent to{" "}
              <span className="font-semibold text-slate-700">
                {form.email}
              </span>
              . Please also check your spam folder if you don't see it.
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-500">
          Our team will review your application. If your profile is
          shortlisted, we will contact you through email.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="btn btn-outline mt-7 inline-flex items-center justify-center gap-2"
        >
          <FilePlus2 size={17} />
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      className="card grid gap-4 p-6 sm:p-8"
      onSubmit={submit}
    >
      <div className="form-field">
        <label htmlFor="candidate">Full name *</label>
        <input
          id="candidate"
          name="name"
          value={form.name}
          onChange={update}
          required
          maxLength={100}
          disabled={isSubmitting}
          placeholder="Your full name"
        />
      </div>

      <div className="form-field">
        <label htmlFor="candidate-email">Email *</label>
        <input
          id="candidate-email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
          maxLength={254}
          disabled={isSubmitting}
          placeholder="you@example.com"
        />
      </div>

      <div className="form-field">
        <label htmlFor="candidate-role">Role of interest *</label>
        <select
          id="candidate-role"
          name="role"
          value={form.role}
          onChange={update}
          required
          disabled={isSubmitting}
        >
          <option value="" disabled>
            Select a role
          </option>
          <option>Subject Teacher</option>
          <option>Academic Coordinator</option>
          <option>Administrative Staff</option>
          <option>Other</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="candidate-resume">
          Upload Resume (PDF) *
        </label>

        <div className="relative">
          <input
            ref={fileInputRef}
            id="candidate-resume"
            name="resume"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleResumeChange}
            required={!resume}
            disabled={isSubmitting}
            className="w-full"
          />
        </div>

        {resume ? (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-3">
            <div className="flex min-w-0 items-center gap-3">
              <FileText
                size={21}
                className="shrink-0 text-green-700"
              />

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {resume.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(resume.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeResume}
              disabled={isSubmitting}
              className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-white hover:text-red-600"
              aria-label="Remove resume"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <p className="mt-2 text-xs text-slate-400">
            <Upload size={13} className="mr-1 inline" />
            Upload your resume in PDF format. Maximum size: 5 MB.
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="candidate-note">
          A short introduction
        </label>
        <textarea
          id="candidate-note"
          name="note"
          value={form.note}
          onChange={update}
          maxLength={2000}
          disabled={isSubmitting}
          placeholder="Tell us briefly about your experience..."
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      <button
        className="btn btn-primary w-fit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          "Submitting..."
        ) : (
          <>
            Submit Interest <Send size={16} />
          </>
        )}
      </button>

      <p className="text-xs text-slate-400">
        * Required fields. A PDF resume is mandatory.
        Our team will contact you through email regarding your application.
      </p>
    </form>
  );
}
