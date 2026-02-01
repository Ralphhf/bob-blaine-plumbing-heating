'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Wrench,
  Droplets,
  ThermometerSun,
  Search,
  ShowerHead,
  Gauge,
  PipetteIcon,
  ClipboardCheck,
} from 'lucide-react';

const services = [
  {
    name: 'Pipe Repair',
    description:
      'Expert pipe repair services for all types of plumbing systems. We fix leaks, bursts, and corrosion quickly.',
    icon: Wrench,
  },
  {
    name: 'Drain Cleaning',
    description:
      'Professional drain cleaning to remove clogs and restore proper flow. Preventive maintenance available.',
    icon: Droplets,
  },
  {
    name: 'Faucet Installation',
    description:
      'Quality faucet installation and replacement for kitchens, bathrooms, and utility areas.',
    icon: ShowerHead,
  },
  {
    name: 'Toilet Repair',
    description:
      'Complete toilet repair services including replacements, seal repairs, and efficiency upgrades.',
    icon: PipetteIcon,
  },
  {
    name: 'Water Heater Maintenance',
    description:
      'Keep your water heater running efficiently with our maintenance, repair, and installation services.',
    icon: ThermometerSun,
  },
  {
    name: 'Leak Detection',
    description:
      'Advanced leak detection technology to find hidden leaks and prevent water damage.',
    icon: Search,
  },
  {
    name: 'Sewer Line Repair',
    description:
      'Comprehensive sewer line services including inspections, repairs, and replacements.',
    icon: Gauge,
  },
  {
    name: 'Plumbing Inspection',
    description:
      'Thorough plumbing inspections to identify issues before they become costly problems.',
    icon: ClipboardCheck,
  },
];

export default function Services() {
  return (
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
            Our Professional Services
          </h2>
          <p className="text-gray-600 text-lg">
            From routine maintenance to emergency repairs, our licensed technicians
            provide comprehensive plumbing solutions for homes and businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
            >
              <div className="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif font-semibold text-lg text-navy-800 mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-navy-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-navy-900 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
