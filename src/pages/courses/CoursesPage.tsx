import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/shared/PageHero';
import { AllCourses } from './AllCourses';
import { CTABanner } from './CTABanner';

export default function CoursesPage() {
  useSEO({
    title: 'Our Courses - Quran Reading, Tajweed & Maqamaat',
    description: 'Explore our Quran courses: Reading for Beginners, Tajweed Rules, Maqamaat & Beautiful Recitation, and Islamic Foundation. All taught 1-on-1 by certified instructors.',
  });

  return (
    <>
      <PageHero
        label="Our Programs"
        headline="Courses for Every Stage"
        subheadline="From your first Arabic letter to mastering the Maqamaat — a structured path for every age and level."
        backgroundImage="/images/quran-page-1.jpg"
        height="350px"
      />
      <AllCourses />
      <CTABanner />
    </>
  );
}
