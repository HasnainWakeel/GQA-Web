import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SectionLabel } from '@/components/shared/SectionLabel';

export function AboutPreview() {
  return (
    <section className="bg-cream py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <ScrollReveal>
            <SectionLabel text="About the Academy" />
            <h2 className="font-display text-2xl lg:text-[32px] text-navy mb-6">
              Enlightening Hearts, One Student at a Time
            </h2>
            <p className="font-body text-base text-muted leading-relaxed mb-4">
              Global Quran Academy was founded with a singular mission: to make authentic, scholar-led
              Quranic education accessible to Muslim families worldwide. We believe every Muslim deserves
              to recite the Quran with proper{' '}
              <span className="font-arabic">Tajweed</span>, understanding the beauty and precision of
              its revelation.
            </p>
            <p className="font-body text-base text-muted leading-relaxed mb-8">
              Our instructors are Hafiz-e-Quran who trained for years in traditional madrasas in Saudi
              Arabia and the UAE. They bring not just knowledge, but the spiritual connection and
              teaching wisdom that only comes from years of dedicated study and practice.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center px-8 py-3.5 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
            >
              Meet Our Instructors
            </Link>
          </ScrollReveal>

          {/* Right: Image */}
          <ScrollReveal delay={0.2}>
            <div className="relative">
              <img
                src="/images/quran-page-1.jpg"
                alt="Quran page with Arabic calligraphy"
                className="w-full rounded-2xl shadow-card object-cover"
                style={{ transform: 'rotate(-2deg)' }}
              />
              <div className="absolute left-0 top-4 bottom-4 w-1 bg-gold rounded-full" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
