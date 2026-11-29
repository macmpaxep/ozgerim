"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCard({ card, holder }: { card: string; holder: string }) {
  const [copied, setCopied] = useState(false);
  const spaced = card.replace(/(\d{4})(?=\d)/g, "$1 ");

  async function copy() {
    try {
      await navigator.clipboard.writeText(card);
    } catch {
      const t = document.createElement("textarea");
      t.value = card;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ничего: номер виден, его можно выделить вручную */
      }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="paycard">
      <p className="small">Номер карты для перевода</p>
      <p className="paycard__num">{spaced}</p>
      <p className="paycard__holder">{holder}</p>
      <button type="button" className="paycard__copy" onClick={copy}>
        {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {copied ? "Скопировано" : "Скопировать номер"}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? "Номер карты скопирован" : ""}
      </span>
    </div>
  );
}
