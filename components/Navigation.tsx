"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const sections = ["Home", "Work", "Services", "About", "Contact"];
export default function Navigation() {
  const path = usePathname();
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const nodes = sections.map((s) => document.getElementById(s.toLowerCase()));
    function update() {
      setScrolled(window.scrollY > 20);
      const end =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 3;
      setActive(
        path !== "/"
          ? "Work"
          : end
            ? "Contact"
            : sections[
                nodes.reduce(
                  (last, n, i) =>
                    n && n.getBoundingClientRect().top < innerHeight * 0.35
                      ? i
                      : last,
                  0,
                )
              ],
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  return (
    <header
      className={scrolled || open ? "solid" : ""}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap topbar">
        <Link className="brand" href="/#home" onClick={() => setOpen(false)}>
          <svg
            viewBox="0 0 114 64"
            className="signature"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M42 15C60 -4 27 5 15 19S43 23 36 33C27 48 2 54 4 45C5 40 23 35 55 26M64 10C61 23 45 52 44 47C41 40 62 3 83 6C95 9 65 29 55 29Q65 26 71 37C83 54 103 42 110 39" />
            <path d="M13 58Q39 47 82 44" strokeWidth="2" />
          </svg>
          <span className="sr-only">{profile.name}</span>
        </Link>
        <a
          className="nav-resume"
          href={profile.resume}
          target="_blank"
          rel="noopener"
        >
          Resume <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          ref={toggle}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="sections" aria-label="Main" className={open ? "open" : ""}>
          {sections.map((s) => (
            <Link
              key={s}
              href={"/#" + s.toLowerCase()}
              aria-current={active === s ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {s}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
