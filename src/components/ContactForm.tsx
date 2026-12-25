"use client";

import { useActionState } from "react";
import { Loader2, Send } from "lucide-react";
import { profile } from "@/data/portfolio";

type FormState = {
  status: "idle" | "success" | "error";
  values: { name: string; email: string; message: string };
};

const initialState: FormState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
};

async function sendMessage(_prev: FormState, data: FormData): Promise<FormState> {
  const values = {
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    message: String(data.get("message") ?? ""),
  };

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...values,
        _subject: `Portfolio message from ${values.name}`,
        _captcha: "false",
        _template: "table",
      }),
    });
    if (!res.ok) throw new Error("Send failed");
    return { ...initialState, status: "success" };
  } catch {
    // Hand the values back so a failed send never loses what was typed.
    return { status: "error", values };
  }
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendMessage, initialState);

  return (
    <form action={formAction} className="mt-7 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="info-label">Name</span>
          <input
            required
            type="text"
            name="name"
            autoComplete="name"
            defaultValue={state.values.name}
            className="field"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="info-label">Email</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            defaultValue={state.values.email}
            className="field"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="info-label">Message</span>
        <textarea
          required
          rows={5}
          name="message"
          defaultValue={state.values.message}
          className="field resize-y leading-relaxed"
          placeholder="Tell me about the role, project, or collaboration..."
        />
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-signal-cyan px-6 font-mono text-sm font-semibold text-industrial-950 transition hover:bg-cyan-400 active:scale-[0.98] disabled:opacity-60 sm:w-auto"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden /> Sending...
          </>
        ) : (
          <>
            <Send size={16} aria-hidden /> Send Message
          </>
        )}
      </button>

      <div role="status">
        {!isPending && state.status === "success" && (
          <p className="rounded-lg border border-signal-green/30 bg-signal-green/10 px-4 py-3 font-mono text-sm text-signal-green">
            Message sent — I&apos;ll respond shortly.
          </p>
        )}
        {!isPending && state.status === "error" && (
          <p className="rounded-lg border border-red-500/30 bg-red-950/30 px-4 py-3 font-mono text-sm break-words text-red-400">
            Could not send. Please email {profile.email} directly.
          </p>
        )}
      </div>
    </form>
  );
}
