import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/shared/PageHero';
import { OurStory } from './OurStory';
import { OurMission } from './OurMission';
import { Instructors } from './Instructors';

export default function AboutPage() {
  useSEO({
    title: 'About - Our Story, Mission & Instructors',
    description: 'Learn about Global Quran Academy\'s mission to bring authentic Quranic education to Muslim families worldwide. Meet our Saudi-trained Hafiz instructors.',
  });

  return (
    <>
      <PageHero
        label="About Global Quran Academy"
        headline="Our Story & Mission"
        subheadline="Bridging tradition and accessibility to bring authentic Quranic education to every home."
        backgroundImage="/images/mosque-interior.jpg"
        height="400px"
      />
      <OurStory />
      <OurMission />
      <Instructors />
    </>
  );
}
