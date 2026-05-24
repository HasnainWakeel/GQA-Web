import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SectionLabel } from '@/components/shared/SectionLabel';

export function OurStory() {
  return (
    <section className="bg-cream py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <ScrollReveal>
            <SectionLabel text="Our Story" />
            <h2 className="font-display text-2xl lg:text-[32px] text-navy mb-6">
              Rooted in Tradition, Reaching the World
            </h2>
            <p className="font-body text-base text-muted leading-relaxed mb-4">
              Global Quran Academy was born from a simple observation: too many Muslims around the world —
              especially in the West — lack access to authentic, traditionally-trained Quran teachers. While
              online learning has exploded in every other field, Quranic education remained fragmented and
              inconsistent.
            </p>
            <p className="font-body text-base text-muted leading-relaxed mb-4">
              Our founder, Qari Hasnain, experienced this firsthand. After spending a decade studying Tajweed
              in the traditional madrasas of Saudi Arabia, he saw Muslim families in the UK, USA, and Canada
              struggling to find qualified teachers for their children — or for themselves. The few options
              available were often impersonal, group-based classes that couldn&apos;t address individual learning needs.
            </p>
            <p className="font-body text-base text-muted leading-relaxed">
              In 2022, Global Quran Academy was established to bridge this gap. By combining the depth of
              traditional Saudi-based Quranic scholarship with the flexibility of one-on-one online learning,
              we created an academy that makes authentic Tajweed education accessible to every Muslim family,
              regardless of geography or schedule.
            </p>
          </ScrollReveal>

          {/* Right: Image */}
          <ScrollReveal delay={0.2}>
            <div className="relative">
              <img
                src="/images/quran-page-2.jpg"
                alt="Quran page"
                className="w-full rounded-2xl shadow-card object-cover"
                style={{ transform: 'rotate(2deg)' }}
              />
              <div className="absolute right-0 top-4 bottom-4 w-1 bg-gold rounded-full" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
