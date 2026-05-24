import { StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "My children have been taking classes with Qari Hasnain for 6 months. Their pronunciation has improved dramatically, and they actually look forward to every session. The flexible timing works perfectly for our schedule in London.",
    author: 'Amina K., London, UK',
  },
  {
    quote: "I started as a complete beginner at 35. Within 3 months, I was reading Surah Al-Fatiha with proper Tajweed. The one-on-one attention made all the difference. Highly recommend to anyone who thinks it's too late to learn.",
    author: 'Mohammed R., Toronto, Canada',
  },
  {
    quote: "The Maqamaat course with Qari Umaim transformed my recitation. I never knew the Quran could sound so beautiful. His expertise in the different melodic modes is truly remarkable. JazakAllah Khair.",
    author: 'Fatima A., Dubai, UAE',
  },
];

export function Testimonials() {
  return (
    <section className="bg-cream py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <SectionLabel text="Testimonials" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-navy">
            What Our Students Say
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="bg-white rounded-2xl p-8 shadow-card border border-gold/10"
            >
              <Quote size={40} className="text-gold mb-4" />
              <p className="font-body text-sm lg:text-base text-muted leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <p className="font-body text-sm text-gold font-medium">
                — {testimonial.author}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
