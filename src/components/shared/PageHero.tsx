import { motion } from 'framer-motion';
import { SectionLabel } from './SectionLabel';

interface PageHeroProps {
  label: string;
  headline: string;
  subheadline: string;
  backgroundImage?: string;
  height?: string;
}

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PageHero({ label, headline, subheadline, backgroundImage, height = '400px' }: PageHeroProps) {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ height }}
    >
      {/* Background Image */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: backgroundImage
            ? 'rgba(10,22,40,0.85)'
            : 'linear-gradient(to bottom, rgba(10,22,40,0.95) 0%, rgba(10,22,40,1) 100%)',
        }}
      />

      {/* Gold Glow */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(circle at center, rgba(201,168,76,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: easeOutExpo }}
        >
          <SectionLabel text={label} centered />
        </motion.div>

        <motion.h1
          className="font-display text-3xl lg:text-[40px] text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: easeOutExpo }}
        >
          {headline}
        </motion.h1>

        <motion.p
          className="font-body text-lg text-white/80 max-w-[600px] mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: easeOutExpo }}
        >
          {subheadline}
        </motion.p>
      </div>
    </section>
  );
}
