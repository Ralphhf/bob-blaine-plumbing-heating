'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Phone, Clock, CheckCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-16 lg:py-20 bg-navy-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-accent-600 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Clock className="w-4 h-4" />
            24/7 Emergency Service Available
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Need a Plumber? We&apos;re Here to Help!
          </h2>

          <p className="text-gray-300 text-lg mb-8">
            Don&apos;t let plumbing problems disrupt your day. Our licensed experts are
            ready to provide fast, reliable service whenever you need it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href="tel:+17322465488"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              (732) 246-5488
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors duration-200 shadow-lg"
            >
              Request a Quote
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-400" />
              <span>Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-400" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-400" />
              <span>Satisfaction Guaranteed</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
