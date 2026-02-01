'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Shield, Clock, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Professional plumbing services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/60" />
      </div>

      <div className="container-custom relative z-10 py-16 lg:py-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 bg-accent-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              12+ Years of Trusted Service
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Professional Plumbing Services You Can Trust
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Reliable, licensed experts for all your plumbing needs. Family-owned
              business serving North Brunswick Township and surrounding areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:+17322465488"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (732) 246-5488
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <Shield className="w-8 h-8 text-accent-400" />
              <div>
                <p className="text-white font-medium">Licensed & Insured</p>
                <p className="text-gray-300 text-sm">Full protection</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <Clock className="w-8 h-8 text-accent-400" />
              <div>
                <p className="text-white font-medium">24/7 Emergency</p>
                <p className="text-gray-300 text-sm">Always available</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <Award className="w-8 h-8 text-accent-400" />
              <div>
                <p className="text-white font-medium">Satisfaction Guaranteed</p>
                <p className="text-gray-300 text-sm">Quality work</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
