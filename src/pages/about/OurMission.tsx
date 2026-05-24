import { BookOpen, Heart, Globe } from 'lucide-react';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal, StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { GeometricPattern } from '@/components/shared/GeometricPattern';
import { motion } from 'framer-motion';

const values = [
  {
    icon: BookOpen,
    title: 'Authentic Scholarship',
    description: 'Every instructor is a certified Hafiz who trained for years in traditional madrasas. We teach Tajweed as it has been preserved for centuries — not shortcuts or approximations.',
  },
  {
    icon: Heart,
    title: 'Personal Connection',
    description: 'One-on-one sessions mean your instructor knows your strengths, your challenges, and your goals. This personal bond is what transforms lessons from information transfer to spiritual growth.',
  },
  {
    icon: Globe,
    title: 'Global Accessibility',
    description: 'We believe geography should never be a barrier to learning the Quran. Our online platform connects students across UK, USA, Canada, and the Gulf with world-class instructors in real-time.',
  },
];

export function OurMission() {
  return (
    <section className="relative bg-navy py-20 lg:py-[120px] overflow-hidden">
      <GeometricPattern className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size={600} opacity={0.04} />
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(201,168,76,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-20">
          <SectionLabel text="Our Mission" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-white mb-8">
            Why We Exist
          </h2>
          <div className="max-w-[700px] mx-auto py-6 border-y border-gold/30">
            <p className="font-body text-lg text-white/85 leading-relaxed italic">
              To make authentic, traditionally-schooled Quranic education accessible to every Muslim
              family worldwide — preserving the beauty and precision of Tajweed through personal,
              one-on-one instruction from certified Hafiz scholars.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="text-center"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-5">
                <value.icon size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-xl text-white mb-3">{value.title}</h3>
              <p className="font-body text-sm text-white/75 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
