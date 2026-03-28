import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/models/contact/ContactExperience";

// Submission states
const STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  ERROR: "error",
};

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState(STATUS.IDLE);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const loading = status === STATUS.LOADING;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(STATUS.LOADING);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setForm({ name: "", email: "", message: "" });
      setStatus(STATUS.SUCCESS);

      // Reset back to idle after 5 seconds
      setTimeout(() => setStatus(STATUS.IDLE), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus(STATUS.ERROR);

      // Reset back to idle after 5 seconds
      setTimeout(() => setStatus(STATUS.IDLE), 5000);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let's Connect"
          sub="💬 Have questions or ideas? Let's talk!"
        />

        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">

              {/* ── Status banners ────────────────────────────────── */}
              {status === STATUS.SUCCESS && (
                <div className="w-full mb-6 px-4 py-3 rounded-lg border border-green-500/40
                               bg-green-500/10 text-green-400 text-sm flex items-center gap-2">
                  <span>✅</span>
                  <span>Message sent! I'll get back to you soon.</span>
                </div>
              )}

              {status === STATUS.ERROR && (
                <div className="w-full mb-6 px-4 py-3 rounded-lg border border-red-500/40
                               bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
                  <span>❌</span>
                  <span>
                    Something went wrong. Check your{" "}
                    <code className="text-xs bg-white/10 px-1 rounded">.env</code>{" "}
                    keys or try again.
                  </span>
                </div>
              )}

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What's your good name?"
                    required
                    disabled={loading}
                  />
                </div>

                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What's your email address?"
                    required
                    disabled={loading}
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="5"
                    required
                    disabled={loading}
                  />
                </div>

                <button type="submit" disabled={loading}>
                  <div className={`cta-button group ${loading ? "opacity-60 cursor-not-allowed" : ""}`}>
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "Sending..." : "Send Message"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-down.svg" alt="arrow" />
                    </div>
                  </div>
                </button>
              </form>
            </div>
          </div>

          <div className="xl:col-span-7 min-h-96">
            <div className="bg-[#cd7c2e] w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;