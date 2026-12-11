import { useState } from "react";
import { Mail, Linkedin, Github, Send, Loader2 } from "lucide-react";
import { LINKS } from "@/lib/constants";
import { contactSchema, CONTACT_API_PATH } from "@/lib/schema";
import { Reveal, SectionHead } from "./Reveal";

const items = [
  { icon: Mail, label: "Email", value: LINKS.email, href: `mailto:${LINKS.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "in/sreenathreddy811", href: LINKS.linkedin, ext: true },
  { icon: Github, label: "GitHub", value: "SREENATHREDDYK", href: LINKS.github, ext: true },
];

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ phase: "idle", msg: "" });

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0]] ||= i.message; });
      setErrors(errs);
      setState({ phase: "idle", msg: "" });
      return;
    }
    setErrors({});
    setState({ phase: "loading", msg: "" });
    try {
      const res = await fetch(CONTACT_API_PATH, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || "Failed to send message");
      }
      setValues({ name: "", email: "", message: "" });
      setState({ phase: "ok", msg: "Thanks! Your message has been sent. I'll get back to you soon." });
    } catch (err) {
      setState({ phase: "error", msg: `${err.message}. You can also email me directly at ${LINKS.email}.` });
    }
  };

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`c-${k}`}>{label}</label>
      {k === "message" ? (
        <textarea id={`c-${k}`} value={values[k]} onChange={set(k)} placeholder={`Your ${label.replace("Your ", "")}`} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} />
      ) : (
        <input id={`c-${k}`} value={values[k]} onChange={set(k)} placeholder={label} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
      )}
      {errors[k] && <p className="err" id={`e-${k}`} role="alert">{errors[k]}</p>}
    </div>
  );

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead eyebrow="Let's Connect" title="Contact" sub="Have a project in mind or want to discuss opportunities? I'd love to hear from you!" />
        <div className="contact-grid">
          <Reveal className="contact-list">
            {items.map(({ icon: Icon, label, value, href, ext }) => (
              <a key={label} href={href} className="contact-item glass" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="info-ic"><Icon size={19} aria-hidden="true" /></span>
                <div><small>{label}</small><span>{value}</span></div>
              </a>
            ))}
          </Reveal>
          <Reveal>
            <form className="form glass" onSubmit={submit} noValidate>
              {field("name", "Your Name", { autoComplete: "name" })}
              {field("email", "Your Email", { type: "email", autoComplete: "email" })}
              {field("message", "Your Message")}
              {state.msg && <p className={`status ${state.phase === "ok" ? "ok" : "bad"}`} role="status">{state.msg}</p>}
              <button className="btn btn-primary" type="submit" disabled={state.phase === "loading"}>
                {state.phase === "loading" ? <><Loader2 size={17} className="spin" aria-hidden="true" /> Sending…</> : <><Send size={17} aria-hidden="true" /> Send Message</>}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
