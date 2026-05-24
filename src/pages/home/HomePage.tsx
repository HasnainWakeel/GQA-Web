import { useSEO } from '@/hooks/useSEO';
import { Hero } from './Hero';
import { Features } from './Features';
import { AboutPreview } from './AboutPreview';
import { CoursesPreview } from './CoursesPreview';
import { InstructorPreview } from './InstructorPreview';
import { Testimonials } from './Testimonials';
import { FinalCTA } from './FinalCTA';

export default function HomePage() {
  useSEO({
    title: 'Master Tajweed with Saudi-Trained Experts',
    description: 'Global Quran Academy offers 1-on-1 online Quran classes with Saudi-trained instructors. Book 2 free trial classes. Serving UK, USA, Canada & Gulf.',
  });

  return (
    <>
      <Hero />
      <Features />
      <AboutPreview />
      <CoursesPreview />
      <InstructorPreview />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
