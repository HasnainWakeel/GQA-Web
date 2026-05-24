import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/shared/PageHero';
import { TrialForm } from './TrialForm';

export default function FreeTrialPage() {
  useSEO({
    title: 'Free Trial - 2 Classes, No Commitment',
    description: 'Book 2 free trial Quran classes with Global Quran Academy. No commitment required. Experience our teaching method firsthand.',
  });

  return (
    <>
      <PageHero
        label="Free Trial Classes"
        headline="Start With 2 Free Trial Classes — No Commitment"
        subheadline="Experience our teaching method, meet your instructor, and get a personalised learning plan — completely free."
        backgroundImage="/images/hero-quran.jpg"
        height="380px"
      />
      <TrialForm />
    </>
  );
}
