import { motion } from 'framer-motion';
import { User, Clock, BarChart3 } from 'lucide-react';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal, StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { GeometricPattern } from '@/components/shared/GeometricPattern';

const features = [
  {
    icon: User,
    title: '1-on-1 Sessions',
    description: 'Personalised, individual attention for every student. Lessons tailored to your pace, level, and goals — from complete beginners to advanced learners.',
  },
  {
    icon: Clock,
    title: 'Flexible Timing',
    description: 'Schedule classes around your life. Morning, evening, or weekend slots available. We accommodate families across UK, USA, Canada & Gulf time zones.',
  },
  {
    icon: BarChart3,
    title: 'Progress Reports',
    description: 'Regular assessments and detailed feedback keep you on track. Know exactly where you stand and what to focus on next in your Quranic journey.',
  },
];

export function Features() {
  return (
    <section className="relative bg-navy py-20 lg:py-[120px] overflow-hidden">
      <GeometricPattern className="right-0 top-1/2 -translate-y-1/2 translate-x-1/4" size={500} opacity={0.05} />
      
      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <SectionLabel text="Why Choose Us" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-white max-w-[600px] mx-auto">
            Learn the Quran the Way It Was Revealed
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="bg-navy-light border border-border rounded-2xl p-8 lg:p-10 hover:border-gold/50 hover:-translate-y-1 hover:shadow-card transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center mb-6">
                <feature.icon size={24} className="text-navy" />
              </div>
              <h3 className="font-display text-xl lg:text-2xl text-white mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-sm lg:text-base text-white/75 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
