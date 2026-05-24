import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, AudioLines, Music, Hand } from 'lucide-react';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal, StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { GeometricPattern } from '@/components/shared/GeometricPattern';

const courses = [
  {
    icon: BookOpen,
    title: 'Quran Reading for Beginners',
    description: 'Learn to read the Quran from scratch. Master the Arabic alphabet, basic pronunciation, and word formation — ideal for children and adults taking their first step.',
    age: 'Ages 5+',
  },
  {
    icon: AudioLines,
    title: 'Tajweed Rules',
    description: 'Go beyond basic reading. Learn the precise rules of articulation (Makharij), characteristics of letters (Sifaat), and all essential Tajweed rules for correct recitation.',
    age: 'Ages 8+',
  },
  {
    icon: Music,
    title: 'Maqamaat & Beautiful Recitation',
    description: 'Elevate your recitation with the melodic modes of Quran (Saba, Nahawand, Sikah and more). Perfect for those who want to recite with emotional depth and rhythmic beauty.',
    age: 'Ages 12+',
  },
  {
    icon: Hand,
    title: 'Islamic Foundation',
    description: 'Build a strong foundation in essential Islamic knowledge: how to pray (Salah), daily duas, articles of faith, and basic Islamic manners for daily life.',
    age: 'Ages 5+',
  },
];

export function CoursesPreview() {
  return (
    <section className="relative bg-navy py-20 lg:py-[120px] overflow-hidden">
      <GeometricPattern className="left-0 top-1/2 -translate-y-1/2 -translate-x-1/4" size={400} opacity={0.04} />
      
      <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <SectionLabel text="Our Programs" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-white mb-4">
            Courses for Every Stage of Your Journey
          </h2>
          <p className="font-body text-lg text-white/75 max-w-[600px] mx-auto">
            From learning the Arabic alphabet to mastering the Maqamaat, we have a program designed for your level.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="bg-navy-light border border-border rounded-2xl p-8 text-center hover:border-gold/50 hover:-translate-y-1 hover:shadow-card transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                <course.icon size={32} className="text-gold" />
              </div>
              <h3 className="font-display text-xl text-white mb-3">{course.title}</h3>
              <p className="font-body text-sm text-white/75 leading-relaxed mb-4">
                {course.description}
              </p>
              <span className="inline-block px-4 py-1 border border-gold text-gold text-xs font-body font-medium rounded-full mb-5">
                {course.age}
              </span>
              <div>
                <Link
                  to="/courses"
                  className="inline-flex items-center text-gold font-body text-sm font-medium uppercase tracking-[1px] hover:text-gold-light transition-colors duration-300"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-12" delay={0.4}>
          <p className="font-body text-base text-white/75 mb-5">
            Not sure which course is right for you? Book a free consultation.
          </p>
          <Link
            to="/free-trial"
            className="inline-flex items-center px-8 py-3.5 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
          >
            Book Free Trial
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
