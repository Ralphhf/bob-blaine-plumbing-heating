'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle,
  Users,
  Calendar,
  Award,
  Shield,
  Clock,
  Phone,
  Heart,
} from 'lucide-react';
import CTA from '@/components/sections/CTA';

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We believe in honest, upfront pricing with no hidden fees or surprises.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description:
      'Every job is completed to the highest standards of quality and craftsmanship.',
  },
  {
    icon: Clock,
    title: 'Reliability',
    description:
      'We show up on time, every time, and complete projects as promised.',
  },
  {
    icon: Heart,
    title: 'Customer Care',
    description:
      'Your satisfaction is our priority. We treat every home like our own.',
  },
];

const timeline = [
  {
    year: '2014',
    title: 'Company Founded',
    description:
      'Bob Blaine established the company with a commitment to quality service.',
  },
  {
    year: '2017',
    title: 'Team Expansion',
    description:
      'Grew to a team of licensed technicians to serve more customers.',
  },
  {
    year: '2020',
    title: '24/7 Service Launch',
    description:
      'Introduced round-the-clock emergency services for our customers.',
  },
  {
    year: 'Today',
    title: 'Trusted Partner',
    description:
      'Serving hundreds of residential and commercial clients across New Jersey.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy-800 py-16 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              About Bob Blaine Plumbing & Heating
            </h1>
            <p className="text-xl text-gray-300">
              A family-owned business dedicated to providing exceptional plumbing
              services with integrity and expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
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
                Our Story
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Bob Blaine Plumbing & Heating was founded with a simple mission: to
                provide reliable, professional plumbing services that customers can
                trust. As a family-owned business with over 12 years of experience,
                we&apos;ve built our reputation on quality workmanship, honest pricing,
                and exceptional customer service.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our team of licensed and insured technicians are highly trained,
                taking pride in their work and going the extra mile to ensure
                customer satisfaction on every job. Whether you&apos;re dealing with a
                minor repair or a major installation, we treat every project with
                the same level of care and attention to detail.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From our home base in North Brunswick Township, we serve residential
                and commercial clients throughout New Jersey. We believe in building
                long-term relationships with our customers, and many of our clients
                have been with us since day one.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="/images/hero.jpg"
                alt="Bob Blaine Plumbing team"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg">
              These principles guide everything we do and define who we are as a
              company.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center"
              >
                <div className="w-14 h-14 bg-navy-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-navy-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mb-4">
              Our Journey
            </h2>
            <p className="text-gray-600 text-lg">
              Milestones that have shaped our company over the years.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex gap-6 pb-8 last:pb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-navy-200 mt-4" />
                  )}
                </div>
                <div className="pt-3">
                  <h3 className="font-serif font-semibold text-lg text-navy-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-navy-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <Calendar className="w-10 h-10 text-accent-500 mx-auto mb-4" />
              <p className="text-4xl font-bold text-white mb-2">12+</p>
              <p className="text-gray-300">Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="text-center"
            >
              <Users className="w-10 h-10 text-accent-500 mx-auto mb-4" />
              <p className="text-4xl font-bold text-white mb-2">1000+</p>
              <p className="text-gray-300">Happy Customers</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-center"
            >
              <Award className="w-10 h-10 text-accent-500 mx-auto mb-4" />
              <p className="text-4xl font-bold text-white mb-2">100%</p>
              <p className="text-gray-300">Satisfaction Rate</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="text-center"
            >
              <Clock className="w-10 h-10 text-accent-500 mx-auto mb-4" />
              <p className="text-4xl font-bold text-white mb-2">24/7</p>
              <p className="text-gray-300">Emergency Service</p>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
