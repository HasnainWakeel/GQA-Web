import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: easeOutExpo }}
      >
        <img
          src="/images/hero-quran.jpg"
          alt="Quran on wooden stand"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,22,40,0.75) 0%, rgba(10,22,40,0.90) 100%)',
        }}
      />

      {/* Gold Glow */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(circle at 30% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] max-w-container mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-[700px]">
          {/* Section Label */}
          <motion.span
            className="inline-block text-xs font-body font-medium uppercase tracking-[2px] text-gold mb-6"
            style={{ borderLeft: '3px solid #c9a84c', paddingLeft: '12px' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: easeOutExpo }}
          >
            Online Quran & Tajweed Academy
          </motion.span>

          {/* Headline */}
          <motion.h1
            className="font-display font-light text-white leading-[1.1] tracking-tight mb-6"
            style={{ fontSize: 'clamp(36px, 6vw, 72px)' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: easeOutExpo }}
          >
            Master{' '}
            <span className="font-arabic font-normal">Tajweed</span>{' '}
            with Saudi-Trained Experts
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="font-body text-lg text-white/85 leading-relaxed max-w-[600px] mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: easeOutExpo }}
          >
            1-on-1 personalised sessions for families in the UK, USA, Canada & Gulf
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: easeOutExpo }}
          >
            <Link
              to="/free-trial"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300"
            >
              Book 2 Free Trial Classes
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent border border-gold text-gold font-body text-sm font-medium uppercase tracking-[1px] rounded-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              Explore Courses
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
