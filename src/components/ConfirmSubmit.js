"use client";

import { useFormStatus } from "react-dom";

/** A submit button that asks first and shows "Working…" while the action runs. */
export default function ConfirmSubmit({ message, className = "", children }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} disabled:opacity-60`}
      onClick={(event) => {
        if (message && !window.confirm(message)) event.preventDefault();
      }}
    >
      {pending ? "Working…" : children}
    </button>
  );
}
