import CityMail from "../components/CityMail";
import { useState } from "react";
import { ChevronsUp, Send, Check, Copy, Mail } from "lucide-react";
import { Heading, Socials } from "../components/Shared";

const address = "pratyushdeoghare48@gmail.com";
const service = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const template = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
const configured = Boolean(service && template && publicKey && !globalThis.portfolioAsset);

function ContactForm() {
  const [state, setState] = useState("idle");
  const busy = state === "sending";
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const name = data.name.trim();
    const email = data.email.trim();
    const message = data.message.trim();
    if (!name || !message) {
      setState("invalid");
      return;
    }
    if (!configured) {
      const draft =
        "mailto:" +
        address +
        "?subject=" +
        encodeURIComponent("Portfolio enquiry from " + name) +
        "&body=" +
        encodeURIComponent(message + "\n\n" + name + "\n" + email);
      window.open(draft, "_blank", "noopener,noreferrer");
      setState("draft");
      return;
    }
    setState("sending");
    let timeout;
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      const request = emailjs.send(
        service,
        template,
        { name, email, message, reply_to: email, from_name: name },
        { publicKey },
      );
      const limit = new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error("timeout")), 15000);
      });
      await Promise.race([request, limit]);
      form.reset();
      setState("sent");
    } catch (err) {
      setState(err.message === "timeout" ? "timeout" : "failed");
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <form
      method="post"
      onSubmit={submit}
      onInput={() => {
        if (!busy) setState("idle");
      }}
    >
      <label>
        Name
        <input
          name="name"
          placeholder="Your name"
          autoComplete="name"
          maxLength="100"
          required
          disabled={busy}
        />
      </label>
      <label>
        Email
        <input
          name="email"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          maxLength="254"
          required
          disabled={busy}
        />
      </label>
      <label className="full">
        Your Message
        <textarea
          name="message"
          placeholder="Tell me about your project or opportunity"
          rows={5}
          maxLength="2000"
          disabled={busy}
          required
        />
      </label>
      <div className="full send">
        <button type="submit" className="button primary" disabled={busy}>
          {busy ? "Sending…" : configured ? "Send Message" : "Open email app"} <Send size={17} />
        </button>
        <div className="form-status" role="status" data-state={state}>
          {state === "sent" && "Message sent. Thanks for getting in touch!"}
          {state === "draft" && "Send the draft from your email app, or use the address on this page."}
          {state === "invalid" && "Please include your name and message."}
          {state === "timeout" && "Delivery unconfirmed. Please contact me by email."}
          {state === "failed" && (
            <>
              Couldn’t send your message. Please <a href={"mailto:" + address}>email me directly</a>.
            </>
          )}
        </div>
      </div>
    </form>
  );
}

export default function Contact() {
  const [copy, setCopy] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(address);
      setCopy("Copied");
    } catch {
      setCopy("Select the email address to copy it.");
    }
  }
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="wrap block contact-inner">
        <div>
          <Heading id="contact-title">Get in Touch – Let’s Connect</Heading>
          <p>
            I’m open to software engineering, AI/ML, data science, and analyst roles. If you’re hiring or
            working on an interesting problem, I’d love to hear from you.
          </p>
          <div className="address">
            <a className="link" href={"mailto:" + address}>
              <Mail size={18} />
              {address}
            </a>
            <button
              type="button"
              aria-label="Copy email address"
              title="Copy email address"
              onClick={copyEmail}
            >
              {copy === "Copied" ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <span className="copy-state" role="status">
            {copy}
          </span>
          <Socials />
          <CityMail />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Pratyush Deoghare</span>
        <a href="#hero">
          Back to top <ChevronsUp size={16} />
        </a>
      </div>
    </footer>
  );
}
