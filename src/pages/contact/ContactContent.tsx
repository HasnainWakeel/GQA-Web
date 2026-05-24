import { useState, type FormEvent } from 'react';
import { Mail, Clock } from 'lucide-react';
import { ScrollReveal, StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { motion } from 'framer-motion';

// Same Formspree endpoint — update with your form ID from https://formspree.io
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnjrzyop';

// Real WhatsApp SVG icon
const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
          Subject: formData.subject || 'Not specified',
          Message: formData.message,
        }),
      });

      if (res.ok) {
        setShowModal(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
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
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-start">
            {/* Left: Form */}
            <ScrollReveal>
              <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-card">
                <h2 className="font-display text-2xl lg:text-[32px] text-navy mb-2">
                  Send Us a Message
                </h2>
                <p className="font-body text-base text-muted mb-8">
                  Fill out the form below and we&apos;ll respond as soon as possible.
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
                    <label className={labelClasses}>Subject</label>
                    <select
                      className={inputClasses}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="">Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Course Information">Course Information</option>
                      <option value="Pricing Question">Pricing Question</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClasses}>Message *</label>
                    <textarea
                      required
                      rows={6}
                      placeholder="How can we help you?"
                      className={inputClasses}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {submitError && (
                    <p className="font-body text-sm text-red-500 text-center">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Right: Contact Cards */}
            <StaggerContainer className="space-y-6">
              {/* WhatsApp Card */}
              <motion.a
                variants={staggerItemVariants}
                href="https://wa.me/923173570107"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-navy-light border border-border rounded-2xl p-8 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-whatsapp flex items-center justify-center flex-shrink-0 text-white">
                    <WhatsAppIcon size={24} />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-[1px] text-gold mb-1">WhatsApp</p>
                    <p className="font-display text-lg text-white">+92 317 3570107</p>
                    <p className="font-body text-xs text-gold mt-1">Click to chat</p>
                  </div>
                </div>
              </motion.a>

              {/* Email Card */}
              <motion.a
                variants={staggerItemVariants}
                href="mailto:globalquranacademyeducation@gmail.com"
                className="block bg-navy-light border border-border rounded-2xl p-8 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-navy" />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-[1px] text-gold mb-1">Email</p>
                    <p className="font-body text-sm text-white break-all">globalquranacademyeducation@gmail.com</p>
                    <p className="font-body text-xs text-gold mt-1">Send email</p>
                  </div>
                </div>
              </motion.a>

              {/* Timezone Card */}
              <motion.div
                variants={staggerItemVariants}
                className="bg-navy-light border border-border rounded-2xl p-8"
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-navy" />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-[1px] text-gold mb-1">Timezone Flexibility</p>
                    <p className="font-body text-sm text-white/80 leading-relaxed">
                      We teach across all time zones — UK, USA, Canada & Gulf. Morning, evening, and weekend slots available.
                    </p>
                  </div>
                </div>
              </motion.div>
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ── Thank You Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 lg:p-12 max-w-md w-full shadow-2xl text-center">
            {/* Checkmark icon */}
            <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-display text-2xl text-navy mb-3">Message Sent!</h3>
            <p className="font-body text-base text-muted leading-relaxed mb-6">
              Thank you for reaching out. We've received your message and will get back to you
              within <span className="font-semibold text-navy">24 hours</span>.
            </p>
            <p className="font-body text-sm text-muted/70 mb-8">
              For a faster response, feel free to message us directly on WhatsApp.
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
