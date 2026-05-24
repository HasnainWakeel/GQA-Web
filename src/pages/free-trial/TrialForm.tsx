import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

// ─── FORMSPREE SETUP ──────────────────────────────────────────────────────────
// 1. Go to https://formspree.io and sign up (free)
// 2. Click "New Form", give it a name, and enter your email
// 3. Copy the form endpoint (looks like: https://formspree.io/f/abcdefgh)
// 4. Replace the string below with your endpoint
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnjrzyop';
// ─────────────────────────────────────────────────────────────────────────────

export function TrialForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    country: '',
    studentAge: '',
    timing: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Allow only + at start and digits — no letters
  const handleWhatsAppChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const filtered = raw.replace(/[^+\d]/g, '');
    setFormData({ ...formData, whatsapp: filtered });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          'Full Name': formData.name,
          'Email Address': formData.email,
          'WhatsApp Number': formData.whatsapp,
          Country: formData.country,
          'Student Age': formData.studentAge,
          'Preferred Timing': formData.timing || 'Not specified',
        }),
      });

      if (res.ok) {
        setShowModal(true);
        setFormData({ name: '', email: '', whatsapp: '', country: '', studentAge: '', timing: '' });
      } else {
        const data = await res.json();
        setSubmitError(data?.errors?.[0]?.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    'w-full bg-navy-light border border-border rounded-lg px-4 py-3.5 text-white font-body text-base placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/15 focus:outline-none transition-all duration-300';
  const labelClasses = 'block font-body text-sm font-medium text-navy mb-2';

  return (
    <>
      <section className="bg-cream py-20 lg:py-[120px]">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-16 items-start">
            {/* Left: Form */}
            <ScrollReveal>
              <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-card">
                <h2 className="font-display text-2xl lg:text-[32px] text-navy mb-2">
                  Book Your Free Trial
                </h2>
                <p className="font-body text-base text-muted mb-8">
                  Fill in your details and we&apos;ll get back to you within 24 hours to schedule your classes.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className={labelClasses}>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className={inputClasses}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className={labelClasses}>Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className={inputClasses}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className={labelClasses}>WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+44 1234 567890"
                      className={inputClasses}
                      value={formData.whatsapp}
                      onChange={handleWhatsAppChange}
                      inputMode="tel"
                    />
                    <p className="font-body text-xs text-muted mt-1">Include country code (e.g. +44, +1, +92)</p>
                  </div>

                  <div>
                    <label className={labelClasses}>Country *</label>
                    <select
                      required
                      className={inputClasses}
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    >
                      <option value="">Select your country</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="UAE">UAE</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Bahrain">Bahrain</option>
                      <option value="Oman">Oman</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClasses}>Student Age *</label>
                    <input
                      type="number"
                      required
                      min="4"
                      max="99"
                      placeholder="e.g., 8"
                      className={inputClasses}
                      value={formData.studentAge}
                      onChange={(e) => setFormData({ ...formData, studentAge: e.target.value })}
                    />
                    <p className="font-body text-xs text-muted mt-1">Age of the student taking the classes</p>
                  </div>

                  <div>
                    <label className={labelClasses}>Preferred Class Timing</label>
                    <select
                      className={inputClasses}
                      value={formData.timing}
                      onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                    >
                      <option value="">Select preferred time</option>
                      <option value="Morning (8am-12pm local)">Morning (8am–12pm local)</option>
                      <option value="Afternoon (12pm-4pm local)">Afternoon (12pm–4pm local)</option>
                      <option value="Evening (4pm-8pm local)">Evening (4pm–8pm local)</option>
                      <option value="Night (8pm-10pm local)">Night (8pm–10pm local)</option>
                      <option value="Weekends only">Weekends only</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>

                  {submitError && (
                    <p className="font-body text-sm text-red-500 text-center">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                  </button>

                  <p className="font-body text-xs text-muted text-center mt-4">
                    Your information is kept confidential and will only be used to contact you about your trial classes.
                  </p>
                </form>
              </div>
            </ScrollReveal>

            {/* Right: Info Card */}
            <ScrollReveal delay={0.2}>
              <div className="bg-navy-light rounded-2xl p-8 lg:p-10 border border-border">
                <h3 className="font-display text-xl text-white mb-2">Prefer WhatsApp?</h3>
                <p className="font-body text-lg text-gold font-medium mb-4">+92 317 3570107</p>
                <a
                  href="https://wa.me/923173570107"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-whatsapp text-white font-body text-sm font-medium rounded-lg hover:scale-[1.02] hover:shadow-[0_4px_12px_rgba(37,211,102,0.3)] transition-all duration-300"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message Us on WhatsApp
                </a>

                <div className="h-[1px] bg-border my-6" />

                <h4 className="font-display text-lg text-white mb-2">Email Us</h4>
                <a
                  href="mailto:globalquranacademyeducation@gmail.com"
                  className="font-body text-sm text-gold hover:text-gold-light transition-colors break-all"
                >
                  globalquranacademyeducation@gmail.com
                </a>

                <div className="mt-6 flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <p className="font-body text-xs text-white/70 leading-relaxed">
                    We teach across all time zones. Whether you&apos;re in London, New York, Toronto, or Dubai —
                    we&apos;ll find a time that works for your family.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Thank You Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 lg:p-12 max-w-md w-full shadow-2xl text-center animate-in fade-in zoom-in duration-300">
            {/* Checkmark icon */}
            <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-display text-2xl text-navy mb-3">Thank You!</h3>
            <p className="font-body text-base text-muted leading-relaxed mb-6">
              Your free trial request has been received. We'll review your details and contact you
              within <span className="font-semibold text-navy">24 hours</span> to schedule your classes.
            </p>
            <p className="font-body text-sm text-muted/70 mb-8">
              In the meantime, feel free to reach us directly on WhatsApp if you have any questions.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="w-full py-3.5 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
