
"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";

type Action = "approve" | "reject";

export default function DecisionClient({
  token,
  initialAction,
}: {
  token: string;
  initialAction: Action;
}) {
  const [action, setAction] = useState<Action>(initialAction);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function confirmDecision(selectedAction: Action) {
    setAction(selectedAction);
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/career-decision", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          action: selectedAction,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to process this decision.",
        );
      }

      setResult(data.message);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  const validToken = /^[a-f0-9]{64}$/.test(token);

  if (result) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-5">
        <div className="card w-full max-w-md p-8 text-center">
          <CheckCircle2
            className="mx-auto text-green-600"
            size={48}
          />
          <h1 className="mt-5 text-2xl font-extrabold">
            Decision processed
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            {result}
          </p>
        </div>
      </main>
    );
  }

  if (!validToken) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-5">
        <div className="card w-full max-w-md p-8 text-center">
          <AlertCircle className="mx-auto text-red-500" size={44} />
          <h1 className="mt-4 text-xl font-extrabold">
            Invalid application link
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            This decision link is invalid. Please check your email.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-5">
      <div className="card w-full max-w-md p-8 text-center">
        <div
          className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${
            action === "approve"
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          <AlertCircle size={30} />
        </div>

        <h1 className="mt-5 text-2xl font-extrabold">
          Confirm your decision
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          You're about to {action} this applicant.
          Please confirm your decision below.
        </p>

        {error && (
          <p role="alert" className="mt-4 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <div className="mt-7 grid gap-3">
          <button
            type="button"
            onClick={() => confirmDecision("approve")}
            disabled={loading}
            className="btn w-full justify-center bg-green-700 text-white hover:bg-green-800 disabled:opacity-50"
          >
            {loading && action === "approve"
              ? "Processing..."
              : "Approve"}
          </button>

          <button
            type="button"
            onClick={() => confirmDecision("reject")}
            disabled={loading}
            className="btn w-full justify-center bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading && action === "reject"
              ? "Processing..."
              : "Reject"}
          </button>

          <button
            type="button"
            onClick={() => window.history.back()}
            disabled={loading}
            className="btn btn-outline w-full justify-center"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        </div>
      </div>
    </main>
  );
}
