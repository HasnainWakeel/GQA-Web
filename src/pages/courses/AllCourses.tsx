import { Link } from 'react-router-dom';
import { BookOpen, AudioLines, Music, Hand } from 'lucide-react';
import { StaggerContainer, staggerItemVariants, ScrollReveal } from '@/components/shared/ScrollReveal';
import { motion } from 'framer-motion';

const courses = [
  {
    icon: BookOpen,
    title: 'Quran Reading for Beginners',
    description: 'Start your Quranic journey from the very beginning. This course takes you from learning the Arabic alphabet to confidently reading full verses of the Quran with basic accuracy. Perfect for young children and adults who have never read Arabic before.',
    learn: [
      'Arabic alphabet recognition and writing',
      'Basic letter sounds and joining rules',
      'Short and long vowel sounds (Harakat)',
      'Sukoon and Shaddah pronunciation',
      'Reading simple Quranic words and verses',
    ],
    age: 'Ages 5+',
  },
  {
    icon: AudioLines,
    title: 'Tajweed Rules',
    description: 'Take your Quran reading to the next level by mastering the science of Tajweed. Learn the precise rules that govern how each letter should be pronounced — from the exact point of articulation (Makharij) to the characteristics that distinguish similar sounds (Sifaat). This course is essential for anyone who wants to recite the Quran as it was revealed.',
    learn: [
      'Points of articulation (Makharij al-Huruf)',
      'Letter characteristics (Sifaat al-Huruf)',
      'Rules of Noon Sakinah and Tanween',
      'Rules of Meem Sakinah',
      'Lengthening rules (Mudood)',
      'Stopping and starting rules (Waqf wa al-Ibtida)',
    ],
    age: 'Ages 8+',
  },
  {
    icon: Music,
    title: 'Maqamaat & Beautiful Recitation',
    description: 'Transform your recitation from correct to truly beautiful. The Maqamaat are the melodic modes used in Quranic recitation that give it emotional depth, rhythm, and spiritual power. Under Qari Umaim\'s guidance, you\'ll learn to recite with the beauty and feeling that touches hearts — including Saba, Nahawand, Sikah, Bayati, and more.',
    learn: [
      'Introduction to Maqamaat theory and history',
      'Saba — the mode of deep emotion and longing',
      'Nahawand — the mode of strength and resolve',
      'Sikah — the mode of gentleness and serenity',
      'Bayati and other essential Maqamaat',
      'Applying Maqamaat to different Surahs based on theme',
    ],
    age: 'Ages 12+',
  },
  {
    icon: Hand,
    title: 'Islamic Foundation',
    description: 'Build a solid foundation in the essential practices and beliefs of Islam. This comprehensive course covers everything a Muslim needs to know for daily life — from performing Salah correctly to memorising essential duas, understanding the articles of faith, and developing good Islamic character. Ideal for children and new Muslims.',
    learn: [
      'How to perform Salah (prayer) step-by-step',
      'Wudu (ablution) rules and common mistakes',
      'Daily essential duas and their meanings',
      'The Six Articles of Faith (Iman)',
      'The Five Pillars of Islam',
      'Islamic manners (Adab) for daily life',
    ],
    age: 'Ages 5+',
  },
];

export function AllCourses() {
  return (
    <section className="bg-cream py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-display text-2xl lg:text-[32px] text-navy mb-4">
            Choose Your Path
          </h2>
          <p className="font-body text-lg text-muted max-w-[700px] mx-auto">
            Each course is taught one-on-one by our certified instructors, tailored to your pace and level.
            All courses include regular assessments and progress tracking.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="bg-white border border-gold/20 rounded-2xl p-8 lg:p-12 hover:border-gold/40 hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300"
              style={{ borderTop: '4px solid #c9a84c' }}
            >
              <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                <course.icon size={36} className="text-gold" />
              </div>
              <h3 className="font-display text-xl lg:text-2xl text-navy text-center mb-4">
                {course.title}
              </h3>
              <p className="font-body text-sm lg:text-base text-muted text-center leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="mb-6">
                <p className="font-body text-xs uppercase tracking-[1px] text-navy font-medium mb-3">
                  What You&apos;ll Learn
                </p>
                <ul className="space-y-2">
                  {course.learn.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="font-body text-sm text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <span className="inline-block px-4 py-1 border border-gold text-gold text-xs font-body font-medium rounded-full mb-5">
                  {course.age}
                </span>
                <div>
                  <Link
                    to="/free-trial"
                    className="inline-flex items-center px-8 py-3 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
                  >
                    Enrol Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
