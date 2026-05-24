import { Link } from 'react-router-dom';
import { SectionLabel } from '@/components/shared/SectionLabel';
import { ScrollReveal, StaggerContainer, staggerItemVariants } from '@/components/shared/ScrollReveal';
import { motion } from 'framer-motion';

const instructors = [
  {
    name: 'Qari Hasnain',
    title: 'Lead Instructor',
    bio: 'Born and raised in Saudi Arabia with a decade of Tajweed study in traditional madrasas. Native-level Arabic phonetics with 5+ years teaching experience.',
    image: '/images/instructor-hasnain.jpg',
  },
  {
    name: 'Qari Umaim',
    title: 'Maqamaat Specialist',
    bio: 'Lived in the UAE, mastering the melodic modes of Quranic recitation including Saba, Nahawand, and Sikah. Hafiz with deep expertise in rhythmic flow.',
    image: '/images/instructor-umaim.jpg',
  },
];

export function InstructorPreview() {
  return (
    <section className="bg-slate-dark py-20 lg:py-[120px]">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <SectionLabel text="Our Scholars" centered />
          <h2 className="font-display text-2xl lg:text-[32px] text-white max-w-[700px] mx-auto">
            Learn from Authentic, Saudi-Trained Instructors
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[900px] mx-auto">
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="text-center"
            >
              <ScrollReveal scale={0.9}>
                <div className="w-40 h-40 lg:w-52 lg:h-52 mx-auto mb-6 rounded-full overflow-hidden border-[3px] border-gold">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
              <h3 className="font-display text-xl lg:text-2xl text-white mb-1">
                {instructor.name}
              </h3>
              <p className="font-body text-xs uppercase tracking-[1px] text-gold mb-4">
                {instructor.title}
              </p>
              <p className="font-body text-sm text-white/75 leading-relaxed max-w-[350px] mx-auto">
                {instructor.bio}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-12">
          <Link
            to="/about"
            className="inline-flex items-center px-8 py-3.5 bg-transparent border border-gold text-gold font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold hover:text-navy transition-all duration-300"
          >
            Full Profiles
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
