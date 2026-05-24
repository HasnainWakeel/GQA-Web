import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { GeometricPattern } from '@/components/shared/GeometricPattern';

export function CTABanner() {
  return (
    <section className="relative bg-navy py-20 lg:py-24 overflow-hidden">
      <GeometricPattern className="right-0 top-1/2 -translate-y-1/2 translate-x-1/4" size={400} opacity={0.04} />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 30% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-display text-2xl lg:text-[32px] text-white mb-4">
            Not Sure Which Course is Right for You?
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="font-body text-lg text-white/80 max-w-[600px] mx-auto mb-8">
            Book a free trial and our instructors will assess your level, discuss your goals,
            and recommend the perfect learning path for you or your child.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Link
            to="/free-trial"
            className="inline-flex items-center px-10 py-4 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
          >
            Book a Free Trial Class
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
