import { Check } from 'lucide-react';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

const hasnainCredentials = [
  'Certified Hafiz-e-Quran',
  '10+ years Tajweed study in Saudi madrasas',
  'Native-level Arabic phonetics',
  '5+ years online teaching experience',
  'Specialist in bridging Arabic phonetics with English',
];

const umaimCredentials = [
  'Certified Hafiz-e-Quran',
  'Trained in UAE under traditional scholars',
  "Master of all major Maqamaat (Saba, Nahawand, A'jam, Bayati, and many more)",
  'Deep expertise in rhythmic flow (Tarteel)',
  'Strong Arabic pronunciation and Qira\'at knowledge',
];

export function Instructors() {
  const dividerRef = useRef(null);
  const dividerInView = useInView(dividerRef, { once: true });

  return (
    <section className="bg-slate-dark py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-20">
          <SectionLabel text="Meet Our Instructors" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-white max-w-[700px] mx-auto">
            Saudi-Trained Scholars Dedicated to Your Growth
          </h2>
        </ScrollReveal>

        {/* Qari Hasnain */}
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-16 items-start">
          <ScrollReveal direction="left" distance={30} duration={0.8}>
            <img
              src="/images/instructor-hasnain.jpg"
              alt="Qari Hasnain"
              className="w-full rounded-2xl border-2 border-gold object-cover"
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h3 className="font-display text-3xl lg:text-[40px] text-white mb-2">Qari Hasnain</h3>
            <p className="font-display text-lg text-gold uppercase tracking-[2px] mb-6">
              Lead Instructor & Founder
            </p>
            <p className="font-body text-base text-white/80 leading-relaxed mb-4">
              Qari Hasnain was born and raised in Saudi Arabia, where he spent over a decade studying
              Tajweed, Qira&apos;at, and Quranic sciences in the country&apos;s traditional madrasas. His training
              followed the classical curriculum — memorizing the entire Quran by heart (becoming a certified
              Hafiz), then spending years mastering the precise rules of pronunciation, articulation points
              (Makharij), and letter characteristics (Sifaat).
            </p>
            <p className="font-body text-base text-white/80 leading-relaxed mb-6">
              What sets Qari Hasnain apart is his exceptional ability to bridge Arabic phonetics with English
              sound equivalents. He understands exactly which English sounds map to which Arabic letters,
              making it easy for students from English-speaking backgrounds to grasp correct pronunciation
              intuitively. His students range from toddlers taking their first steps in reading to adults who
              have long dreamed of reciting correctly.
            </p>
            <ul className="space-y-2.5">
              {hasnainCredentials.map((cred, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check size={16} className="text-gold flex-shrink-0" />
                  <span className="font-body text-sm text-white">{cred}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        {/* Divider */}
        <motion.div
          ref={dividerRef}
          className="my-16 lg:my-20 h-[1px] bg-gold/20"
          initial={{ scaleX: 0 }}
          animate={dividerInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        />

        {/* Qari Umaim */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-16 items-start">
          <ScrollReveal>
            <h3 className="font-display text-3xl lg:text-[40px] text-white mb-2">Qari Umaim</h3>
            <p className="font-display text-lg text-gold uppercase tracking-[2px] mb-6">
              Maqamaat Specialist
            </p>
            <p className="font-body text-base text-white/80 leading-relaxed mb-4">
              Qari Umaim spent formative years in the United Arab Emirates, where he immersed himself in
              the rich tradition of Quranic recitation (Tilawah). After completing his Hifz, he dedicated
              himself to studying the Maqamaat — the melodic modes that give Quranic recitation its emotional
              depth and beauty. He has mastered all major Maqamaat including Saba, Nahawand, Sikah, Bayati,
              and more.
            </p>
            <p className="font-body text-base text-white/80 leading-relaxed mb-6">
              His expertise lies in helping students develop not just correct pronunciation, but a beautiful,
              flowing recitation that captures the rhythm and emotion of the Quran. Qari Umaim believes that
              every Muslim should experience the Quran not just as text to be read, but as a living, breathing
              melody that touches the heart.
            </p>
            <ul className="space-y-2.5">
              {umaimCredentials.map((cred, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check size={16} className="text-gold flex-shrink-0" />
                  <span className="font-body text-sm text-white">{cred}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right" distance={30} duration={0.8} delay={0.2}>
            <img
              src="/images/instructor-umaim.jpg"
              alt="Qari Umaim"
              className="w-full rounded-2xl border-2 border-gold object-cover"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
