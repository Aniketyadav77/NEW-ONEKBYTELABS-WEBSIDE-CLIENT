'use client';
import { useState } from 'react';

const contactReasons = [
  'Product Inquiry',
  'Request Demo Unit',
  'Partnership / Integration',
  'Technical Support',
  'Press & Media',
  'Other',
];

const officeDetails = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Headquarters',
    value: 'Bengaluru, Karnataka, India',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'info@onekbytelabs.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2H6.5a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.83-.83a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '+91 7987021642',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 1 business day',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', reason: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError(null);

    // ── Basic client-side validation ─────────────────────────────
    const errors = [];
    if (!form.name || form.name.trim().length < 2) {
      errors.push('Name is required (min 2 characters).');
    }
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.push('A valid email address is required.');
    }
    if (!form.reason || form.reason.trim() === '') {
      errors.push('Reason for contact is required.');
    }
    if (!form.message || form.message.trim().length < 10) {
      errors.push('Message is required (min 10 characters).');
    }
    if (errors.length > 0) {
      setApiError(errors.join(' '));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Something went wrong. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setApiError('Unable to reach the server. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <main className="relative z-10 pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* ── Page Header ─────────────────────────────── */}
          <div className="text-center mb-16 fade-up">
            <div className="status-chip mx-auto mb-6 w-fit">
              <span className="label-caps text-[#FF6B00]">Get in Touch</span>
            </div>
            <h1
              className="font-extrabold text-[#1A1A1A] mb-5 tracking-tight"
              style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: '1.08' }}
            >
              Let&apos;s Build the Future<br />
              <span className="text-[#FF6B00]">Together</span>
            </h1>
            <p className="text-lg text-[#5a4136] max-w-xl mx-auto leading-relaxed">
              Whether you&apos;re evaluating hardware, exploring partnership opportunities, or need
              technical support — our team is ready to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* ── Office Details Panel ─────────────────── */}
            <div className="lg:col-span-2 space-y-4">
              {officeDetails.map((d) => (
                <div key={d.label} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[rgba(255,107,0,0.08)] border border-[rgba(255,107,0,0.15)] text-[#FF6B00] flex-shrink-0">
                    {d.icon}
                  </div>
                  <div>
                    <p className="label-caps text-[#5a4136]/70 mb-1" style={{ fontSize: '10px' }}>{d.label}</p>
                    <p className="text-sm font-semibold text-[#1A1A1A]">{d.value}</p>
                  </div>
                </div>
              ))}


            </div>

            {/* ── Contact Form ─────────────────────────── */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-3xl p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[rgba(255,107,0,0.1)] border border-[rgba(255,107,0,0.2)] flex items-center justify-center mx-auto mb-5">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Submitted Successfully</h3>
                    <p className="text-[#5a4136] leading-relaxed">
                      Our team will reach out to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="label-caps text-[#1A1A1A] block mb-2" style={{ fontSize: '10px' }}>
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="input-field w-full rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#5a4136]/40"
                          style={{ fontFamily: 'inherit' }}
                        />
                      </div>
                      <div>
                        <label className="label-caps text-[#1A1A1A] block mb-2" style={{ fontSize: '10px' }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className="input-field w-full rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#5a4136]/40"
                          style={{ fontFamily: "'Geist', monospace" }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label-caps text-[#1A1A1A] block mb-2" style={{ fontSize: '10px' }}>
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="input-field w-full rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#5a4136]/40"
                        style={{ fontFamily: 'inherit' }}
                      />
                    </div>

                    <div>
                      <label className="label-caps text-[#1A1A1A] block mb-2" style={{ fontSize: '10px' }}>
                        Reason for Contact *
                      </label>
                      <select
                        name="reason"
                        value={form.reason}
                        onChange={handleChange}
                        required
                        className="input-field w-full rounded-xl px-4 py-3 text-sm text-[#1A1A1A] cursor-pointer"
                        style={{ fontFamily: 'inherit' }}
                      >
                        <option value="" disabled>Select a topic…</option>
                        {contactReasons.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="label-caps text-[#1A1A1A] block mb-2" style={{ fontSize: '10px' }}>
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Describe your use case, deployment environment, or question in detail…"
                        className="input-field w-full rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#5a4136]/40 resize-none"
                        style={{ fontFamily: 'inherit' }}
                      />
                    </div>

                    {/* ── API Error Banner ───────────────────────── */}
                    {apiError && (
                      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-shrink-0">
                          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                        <p className="text-sm text-red-700 leading-relaxed">{apiError}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-[#FF6B00] text-white rounded-xl font-bold text-sm tracking-wide transition-all hover:bg-[#1A1A1A] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {submitting ? 'Sending…' : 'Send Message'}
                      {!submitting && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                      )}
                    </button>

                    <p className="text-xs text-[#5a4136]/60 text-center leading-relaxed">
                      We respect your privacy. Your information is never sold or shared with third parties.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
