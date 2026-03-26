import { useState, type ChangeEvent, type FormEvent } from "react";

// Replace YOUR_FORM_ID with your Formspree form ID from https://formspree.io
const FORMSPREE_URL = "https://formspree.io/f/xqegkepj";

const contactMethods = [
  {
    label: "Email Address",
    value: "anshojha420@gmail.com",
    href: "mailto:anshojha420@gmail.com",
    description: "Preferred for professional inquiries",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+91 9956126495",
    href: "tel:+919956126495",
    description: "Mon–Fri, 9 AM – 6 PM IST",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Phagwara, Punjab, India",
    href: null,
    description: "Open to remote & on-site roles",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

const socials = [
  {
    name: "GitHub",
    username: "@anshojha-12312163",
    href: "https://github.com/anshojha-12312163",
    label: "Repositories & contributions",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    username: "in/anshojha45",
    href: "https://www.linkedin.com/in/anshojha45",
    label: "Professional networking",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, subject: form.subject, message: form.message }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try emailing directly.");
      }
    } catch {
      setError("Network error. Please try emailing directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen flex items-center py-32 grid-overlay">
      <div className="w-full px-8 lg:px-16 xl:px-20">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="mb-20">
            <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary mb-4 scroll-reveal">
              — Let's Connect
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 scroll-reveal">
              Get In Touch
            </h2>
            <p className="font-body text-xl text-foreground/60 max-w-2xl scroll-reveal leading-relaxed">
              I'm actively seeking internship opportunities and open to collaborating on innovative projects.
              Drop a message and I'll get back to you within 24 hours.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">

            {/* Left — Info */}
            <div className="lg:col-span-2 space-y-5">

              {/* Contact Cards */}
              {contactMethods.map((method, i) => (
                <div
                  key={method.label}
                  className="clip-futuristic bg-card border border-border p-6 group hover:border-primary/40 hover:shadow-[0_0_30px_hsl(174,100%,50%,0.08)] transition-all duration-300 scroll-reveal"
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300">
                      {method.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-1">{method.label}</p>
                      {method.href ? (
                        <a href={method.href} className="font-mono text-base text-foreground hover:text-primary transition-colors duration-200 block truncate">
                          {method.value}
                        </a>
                      ) : (
                        <p className="font-mono text-base text-foreground truncate">{method.value}</p>
                      )}
                      <p className="text-xs text-foreground/40 mt-0.5">{method.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Socials */}
              <div className="pt-4">
                <p className="text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-4">Professional Profiles</p>
                <div className="grid grid-cols-2 gap-4">
                  {socials.map((s, i) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clip-futuristic bg-card border border-border p-5 group hover:border-secondary/40 hover:shadow-[0_0_30px_hsl(280,100%,70%,0.08)] transition-all duration-300 scroll-reveal hover:-translate-y-0.5"
                      style={{ transitionDelay: `${i * 0.08}s` }}
                    >
                      <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary/20 transition-colors duration-300 mb-3">
                        {s.icon}
                      </div>
                      <p className="font-display text-sm font-bold text-foreground">{s.name}</p>
                      <p className="font-mono text-xs text-primary/60 mt-0.5">{s.username}</p>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability badge */}
              <div className="clip-futuristic bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 p-5 scroll-reveal">
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <span className="font-display text-sm font-bold text-foreground uppercase tracking-wider">Available for Work</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {["Internships", "Freelance", "Open Source", "Consulting"].map(tag => (
                    <div key={tag} className="flex items-center gap-2 text-sm text-foreground/70">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-primary flex-shrink-0">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                      </svg>
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="lg:col-span-3">
              <div className="clip-futuristic bg-card border border-border p-8 md:p-10 scroll-reveal">
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">Send a Message</h3>
                <p className="text-sm text-foreground/50 mb-8">Fill out the form and I'll respond as soon as possible.</p>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="font-display text-xl font-bold text-foreground mb-2">Message Sent</p>
                    <p className="text-foreground/50 text-sm">Your email client should have opened. I'll get back to you soon.</p>
                    <button onClick={() => setSubmitted(false)} className="mt-6 text-xs text-primary hover:underline">Send another</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full bg-background border border-border rounded-none px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:shadow-[0_0_0_1px_hsl(174,100%,50%,0.2)] transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full bg-background border border-border rounded-none px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:shadow-[0_0_0_1px_hsl(174,100%,50%,0.2)] transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-2">Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Internship Opportunity / Project Collaboration"
                        className="w-full bg-background border border-border rounded-none px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:shadow-[0_0_0_1px_hsl(174,100%,50%,0.2)] transition-all duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-foreground/40 font-semibold mb-2">Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, opportunity, or just say hello..."
                        className="w-full bg-background border border-border rounded-none px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/60 focus:shadow-[0_0_0_1px_hsl(174,100%,50%,0.2)] transition-all duration-200 resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <p className="text-xs text-foreground/30">* Required fields</p>
                      <button
                        type="submit"
                        disabled={sending}
                        className="clip-btn px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-display text-xs uppercase tracking-widest hover:shadow-[0_0_30px_hsl(174,100%,50%,0.35)] transition-all duration-300 flex items-center gap-3 group disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <span>{sending ? "Sending..." : "Send Message"}</span>
                        {!sending && (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
