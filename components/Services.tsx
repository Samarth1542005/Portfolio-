"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { enquiry, services } from "@/data/profile";
export default function Services() {
  const [index, setIndex] = useState(0);
  const item = services[index];
  return (
    <div className="notebook">
      <div className="choices">
        <h3>What do you need help with?</h3>
        {services.map((s, i) => (
          <button
            key={s.title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <span aria-hidden="true">{i === index ? "✓" : ""}</span>
            {s.title}
          </button>
        ))}
      </div>
      <div className="pitch" aria-live="polite">
        <div key={index}>
          <h3>{item.caption}</h3>
          <p>{item.copy}</p>
          <Link href={item.href} className="textlink">
            See {item.example}
            <ArrowUpRight size={16} />
          </Link>
          <p className="question">{item.question}</p>
          <a className="button primary" href={enquiry(index)}>
            Start an email <Mail />
          </a>
        </div>
      </div>
    </div>
  );
}
