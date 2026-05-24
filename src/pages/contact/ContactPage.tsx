import { useSEO } from '@/hooks/useSEO';
import { PageHero } from '@/components/shared/PageHero';
import { ContactContent } from './ContactContent';

export default function ContactPage() {
  useSEO({
    title: 'Contact Us',
    description: 'Get in touch with Global Quran Academy. Contact us via WhatsApp, email, or our contact form. We typically respond within a few hours.',
  });

  return (
    <>
      <PageHero
        label="Get in Touch"
        headline="We'd Love to Hear From You"
        subheadline="Have questions about our courses, pricing, or scheduling? Reach out — we typically respond within a few hours."
        height="350px"
      />
      <ContactContent />
    </>
  );
}
