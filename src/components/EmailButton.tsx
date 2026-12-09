"use client";

import { Mail } from "lucide-react";
import { Toast, copyText, useToast } from "./Toast";

type Props = { email: string; className?: string };

/** Opens the mail client and copies the address at the same time. */
export function EmailButton({ email, className = "" }: Props) {
  const { message, show } = useToast();

  if (!email) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-full bg-soft px-6 py-3 text-sm font-medium text-ink/65 ${className}`}
      >
        <Mail size={16} aria-hidden="true" />
        Email coming soon
      </button>
    );
  }

  return (
    <>
      <a
        href={`mailto:${email}`}
        onClick={async () => {
          if (await copyText(email)) show("Email copied");
        }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-black/80 ${className}`}
      >
        <Mail size={16} aria-hidden="true" />
        Email Me
      </a>
      <Toast message={message} />
    </>
  );
}
