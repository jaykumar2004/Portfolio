import React, { useState } from "react";
import { ArrowUpRight, Copy, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import SectionHeading from "../components/SectionHeading";

const EMAIL = "jaykumarjangid@gmail.com";

const fields = [
  { name: "name", label: "Your name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", autoComplete: "email" },
];

const inputClass = "rounded border border-j-line bg-j-bg px-3 py-3 text-xs font-normal outline-none focus:border-[#c6ad4e]";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);

  // Functional update so rapid typing never overwrites a previous keystroke.
  const update = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.prompt("Copy this email address:", EMAIL);
    }
  };

  return (
    <div className="max-w-4xl">
      <SectionHeading
        eyebrow="SAY HELLO"
        title={
          <>
            Let's talk
            <br />
            <span className="text-j-muted">about your idea.</span>
          </>
        }
        description="Have an opportunity, a project idea or just want to connect? Send me a message."
      />
      <div className="grid gap-4 md:grid-cols-[1.2fr_.8fr]">
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-lg border border-j-line bg-j-surface p-5 sm:p-6">
          {fields.map((f) => (
            <label key={f.name} className="flex flex-col gap-2 text-[11px] font-bold">
              {f.label}
              <input
                required
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                value={form[f.name]}
                onChange={update}
                placeholder={f.placeholder}
                className={inputClass}
              />
            </label>
          ))}
          <label className="flex flex-col gap-2 text-[11px] font-bold">
            Message
            <textarea
              required
              name="message"
              rows={5}
              value={form.message}
              onChange={update}
              placeholder="Tell me a little about it..."
              className={`resize-y ${inputClass}`}
            />
          </label>
          <div className="flex flex-col gap-2">
            <button
              type="submit"
              className="inline-flex min-h-11 self-start items-center gap-2 rounded border border-[#d9c15e] bg-j-yellow px-4 text-xs font-bold text-[#24221a] hover:bg-j-yellowHover"
            >
              <Send size={15} aria-hidden="true" />
              Send message
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <p className="text-[11px] text-j-muted">Your email app will open with this message ready to send.</p>
          </div>
        </form>

        <aside className="rounded-lg border border-j-line bg-j-surface p-5 sm:p-6">
          <p className="flex items-center gap-2 text-[10px] font-extrabold tracking-widest text-j-muted">
            <span className="h-2 w-2 rounded-full bg-[#a9d9bf]" aria-hidden="true" />
            CONTACT DETAILS
          </p>
          <h3 className="mb-2 mt-7 font-display text-xl font-bold">Prefer email?</h3>
          <a href={`mailto:${EMAIL}`} className="break-all text-xs font-bold">
            {EMAIL} <ArrowUpRight className="inline" size={14} aria-hidden="true" />
          </a>
          <div>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 inline-flex min-h-9 items-center gap-2 rounded border border-j-line px-3 text-xs font-bold hover:bg-j-hover"
            >
              <Copy size={14} aria-hidden="true" />
              {copied ? "Copied!" : "Copy address"}
            </button>
          </div>
          <div className="my-5 h-px bg-j-line" />
          <p className="mb-3 text-xs text-j-muted">Find me around the web</p>
          <a
            className="mb-3 flex items-center gap-2 text-xs text-j-muted hover:text-j-text"
            href="https://github.com/jaykumar2004"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon size={16} aria-hidden="true" />
            GitHub
          </a>
          <a
            className="flex items-center gap-2 text-xs text-j-muted hover:text-j-text"
            href="https://www.linkedin.com/in/jay-kumar-jangid-471893225/"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon size={16} aria-hidden="true" />
            LinkedIn
          </a>
        </aside>
      </div>
    </div>
  );
}
