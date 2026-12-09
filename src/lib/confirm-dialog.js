"use client";

/**
 * In-page confirm dialog that matches the site, instead of the browser's window.confirm().
 * Resolves true when the person confirms. Escape, the backdrop and Cancel all resolve false.
 */
export function askConfirm(message, { confirmLabel = "Delete", danger = true } = {}) {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className =
      "m-auto w-[min(92vw,24rem)] rounded-2xl border border-line bg-ink-soft p-6 text-cream shadow-xl backdrop:bg-black/40";
    dialog.setAttribute("aria-label", "Confirm");
    const text = document.createElement("p");
    text.className = "text-base leading-7";
    text.textContent = message;
    const row = document.createElement("div");
    row.className = "mt-6 flex justify-end gap-2";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = "Cancel";
    cancel.className = "inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-semibold text-cream hover:border-gold/40";
    const ok = document.createElement("button");
    ok.type = "button";
    ok.textContent = confirmLabel;
    ok.className = `inline-flex h-10 items-center rounded-lg px-4 text-sm font-semibold text-white ${danger ? "bg-[#b91c1c] hover:bg-[#991b1b]" : "bg-gold hover:bg-gold-bright"}`;
    row.append(cancel, ok);
    dialog.append(text, row);
    document.body.append(dialog);
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      dialog.close();
      dialog.remove();
      resolve(value);
    };
    cancel.addEventListener("click", () => finish(false));
    ok.addEventListener("click", () => finish(true));
    dialog.addEventListener("cancel", () => finish(false));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) finish(false);
    });
    dialog.showModal();
    cancel.focus();
  });
}
