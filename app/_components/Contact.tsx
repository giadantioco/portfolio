"use client";

import { useState, type FormEvent } from "react";
import { DICTIONARY, type Lang } from "../data/i18n";
import Container from "./Container";
import Reveal from "./Reveal";

// Public Formspree endpoint: safe in client code, it holds no secret key.
const FORM_ENDPOINT = "https://formspree.io/f/mpprpppw";
const EMAIL = "giada.antioco@gmail.com";

const FOCUS_STYLES =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon focus-visible:rounded-md";

const FIELD_STYLES = `w-full resize-none rounded-none border-0 border-b border-line-strong bg-transparent py-2.5 font-mono text-xl leading-[1.4] text-off-white ${FOCUS_STYLES}`;

const DIRECT_LINK_STYLES = `transition-colors hover:text-melon ${FOCUS_STYLES}`;

type FormStatus = "idle" | "sending" | "sent" | "error";

interface ContactProps {
  lang: Lang;
}

// Gets lang, not the dictionary: its functions (count, tip) can't be passed to a client component.
export default function Contact({ lang }: ContactProps) {
  const dictionary = DICTIONARY[lang];
  const [status, setStatus] = useState<FormStatus>("idle");
  const statusMessages: Record<FormStatus, string> = {
    idle: "",
    sending: dictionary.sending,
    sent: dictionary.sent,
    error: dictionary.sendError,
  };

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      // Accept: application/json makes Formspree answer with JSON instead of redirecting
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok)
        throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const isSending = status === "sending";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="text-off-white"
    >
      <Container className="pt-[clamp(72px,9vw,128px)] pb-[clamp(48px,5vw,64px)]">
        <Reveal className="mb-12">
          <h2
            id="contact-title"
            className="font-display text-[clamp(42px,7.4vw,106px)] leading-[0.94] font-bold tracking-[-0.02em]"
          >
            {dictionary.contactTitle.start}
            <span className="text-melon">{dictionary.contactTitle.accent}</span>
            <br />
            {dictionary.contactTitle.end}
          </h2>
        </Reveal>

        {/* Form | direct links, one column at ≤820px */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 min-[821px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <form onSubmit={sendMessage} className="flex flex-col gap-5">
            <Reveal index={1}>
              <label className="flex flex-col gap-2 font-mono text-[13px] text-muted">
                {dictionary.msg}
                <textarea
                  name="message"
                  rows={3}
                  required
                  className={FIELD_STYLES}
                />
              </label>
            </Reveal>
            <Reveal index={3}>
              <label className="flex flex-col gap-2 font-mono text-[13px] text-muted">
                {dictionary.email}
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className={FIELD_STYLES}
                />
              </label>
            </Reveal>
            <Reveal index={4} className="mt-2 self-start">
              <button
                type="submit"
                disabled={isSending}
                className={`inline-flex min-h-12 cursor-pointer items-center rounded-[10px] border-[1.5px] border-transparent bg-pink px-5.5 font-display text-[15px] font-semibold tracking-[0.02em] text-violet uppercase transition-[border-color,opacity] duration-200 hover:border-melon disabled:opacity-40 disabled:pointer-events-none ${FOCUS_STYLES}`}
              >
                {dictionary.send}
              </button>
            </Reveal>
            <p
              role="status"
              className={`m-0 min-h-5 font-mono text-[13px] ${status === "error" ? "text-pink" : "text-melon"}`}
            >
              {statusMessages[status]}
            </p>
          </form>

          <Reveal
            index={2}
            className="flex flex-col items-start gap-3.5 font-mono text-[15px] text-soft"
          >
            <span className="text-muted">{dictionary.orwrite}</span>
            <a
              href={`mailto:${EMAIL}`}
              className={`text-lg text-off-white wrap-anywhere ${DIRECT_LINK_STYLES}`}
            >
              {EMAIL}
            </a>
            <a
              href="https://www.linkedin.com/in/giada-antioco/"
              target="_blank"
              rel="noopener noreferrer"
              className={DIRECT_LINK_STYLES}
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/giadantioco"
              target="_blank"
              rel="noopener noreferrer"
              className={DIRECT_LINK_STYLES}
            >
              GitHub ↗
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
