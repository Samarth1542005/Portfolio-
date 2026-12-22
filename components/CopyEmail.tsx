"use client";
import { profile } from "@/data/profile";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
export default function CopyEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
  }
  return profile.email ? (
    <div className="flex items-center flex-wrap gap-3 mb-7">
      <a className="accent break-all text-xl" href={"mailto:" + profile.email}>
        {profile.email}
      </a>
      <button className="round" aria-label="Copy email" onClick={copy}>
        {status === "Copied" ? <Check /> : <Copy />}
      </button>
      <span role="status">{status}</span>
    </div>
  ) : null;
}
