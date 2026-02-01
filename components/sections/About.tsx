'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Users, Calendar, Award } from 'lucide-react';

const features = [
  'Licensed & Insured Technicians',
  '24/7 Emergency Services',
  'Upfront, Transparent Pricing',
  'Satisfaction Guaranteed',
  'Same-Day Service Available',
  'Free Estimates',
];

const stats = [
  { value: '12+', label: 'Years Experience', icon: Calendar },
  { value: '1000+', label: 'Happy Customers', icon: Users },
  { value: '100%', label: 'Satisfaction', icon: Award },
];

export default function AboutSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mb-6">
              Your Trusted Local Plumbing Experts
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              As a family-owned business with over 12 years of experience, Bob
              Blaine Plumbing & Heating has built a reputation for providing
              exceptional plumbing and heating services to homes and businesses
              throughout North Brunswick Township and surrounding areas.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our team of licensed and insured technicians are highly trained,
              taking pride in their work and going the extra mile to ensure
              customer satisfaction on every job. Whether you&apos;re dealing with a
              leaky faucet, a clogged drain, or a malfunctioning water heater, our
              experts are just a phone call away.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent-600 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-navy-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-navy-900 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Learn More About Us
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="bg-navy-800 rounded-2xl p-8 lg:p-10">
              <h3 className="text-2xl font-serif font-bold text-white mb-8 text-center">
                Why Choose Us?
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-4 bg-white/10 rounded-xl p-4"
                  >
                    <div className="w-14 h-14 bg-accent-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <p className="text-gray-300">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/20 text-center">
                <p className="text-gray-300 mb-4">Ready to get started?</p>
                <a
                  href="tel:+17322465488"
                  className="inline-flex items-center justify-center bg-white text-navy-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 w-full"
                >
                  Call (732) 246-5488
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
