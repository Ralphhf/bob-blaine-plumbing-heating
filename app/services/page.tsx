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
  CheckCircle,
  Phone,
} from 'lucide-react';
import CTA from '@/components/sections/CTA';

const services = [
  {
    id: 'pipe-repair',
    name: 'Pipe Repair',
    description:
      'Expert pipe repair services for all types of plumbing systems. We handle leaks, bursts, corrosion, and general wear and tear with precision.',
    features: [
      'Emergency pipe repairs',
      'Leak detection and repair',
      'Pipe replacement',
      'Corrosion treatment',
      'Pipe insulation',
    ],
    icon: Wrench,
  },
  {
    id: 'drain-cleaning',
    name: 'Drain Cleaning',
    description:
      'Professional drain cleaning services to remove stubborn clogs and restore proper flow. We use advanced equipment for thorough cleaning.',
    features: [
      'Clog removal',
      'Hydro jetting',
      'Video inspection',
      'Preventive maintenance',
      'Root removal',
    ],
    icon: Droplets,
  },
  {
    id: 'faucet-installation',
    name: 'Faucet Installation',
    description:
      'Quality faucet installation and replacement for kitchens, bathrooms, and utility areas. We work with all major brands.',
    features: [
      'New faucet installation',
      'Faucet replacement',
      'Repair services',
      'Fixture upgrades',
      'Commercial installations',
    ],
    icon: ShowerHead,
  },
  {
    id: 'toilet-repair',
    name: 'Toilet Repair',
    description:
      'Complete toilet repair and replacement services. From running toilets to complete installations, we handle it all.',
    features: [
      'Running toilet repair',
      'Leak fixes',
      'New toilet installation',
      'Efficiency upgrades',
      'Clog removal',
    ],
    icon: PipetteIcon,
  },
  {
    id: 'water-heater',
    name: 'Water Heater Maintenance',
    description:
      'Keep your water heater running efficiently with our comprehensive maintenance, repair, and installation services.',
    features: [
      'Annual maintenance',
      'Repair services',
      'New installations',
      'Tankless options',
      'Energy efficiency upgrades',
    ],
    icon: ThermometerSun,
  },
  {
    id: 'leak-detection',
    name: 'Leak Detection',
    description:
      'Advanced leak detection technology to find hidden leaks before they cause costly water damage to your property.',
    features: [
      'Electronic detection',
      'Infrared scanning',
      'Slab leak detection',
      'Non-invasive methods',
      'Comprehensive reports',
    ],
    icon: Search,
  },
  {
    id: 'sewer-line',
    name: 'Sewer Line Repair',
    description:
      'Comprehensive sewer line services including camera inspections, repairs, and complete replacements when needed.',
    features: [
      'Camera inspections',
      'Trenchless repairs',
      'Line replacement',
      'Root removal',
      'Preventive maintenance',
    ],
    icon: Gauge,
  },
  {
    id: 'inspection',
    name: 'Plumbing Inspection',
    description:
      'Thorough plumbing inspections to identify issues before they become costly problems. Perfect for home buyers and sellers.',
    features: [
      'Full system inspection',
      'Detailed reports',
      'Problem identification',
      'Maintenance recommendations',
      'Pre-purchase inspections',
    ],
    icon: ClipboardCheck,
  },
];

export default function ServicesPage() {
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
              Our Professional Services
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive plumbing and heating solutions for residential and
              commercial properties. Licensed, insured, and guaranteed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-navy-800 rounded-lg flex items-center justify-center">
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-800">
                      {service.name}
                    </h2>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-accent-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-navy-800 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-navy-900 transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    Request Service
                  </Link>
                </div>

                <div
                  className={`bg-gray-50 rounded-2xl p-8 ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="text-center">
                    <service.icon className="w-24 h-24 text-navy-300 mx-auto mb-6" />
                    <h3 className="font-serif font-semibold text-lg text-navy-800 mb-2">
                      Need {service.name}?
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Our licensed technicians are ready to help.
                    </p>
                    <a
                      href="tel:+17322465488"
                      className="inline-flex items-center justify-center gap-2 bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors duration-200 w-full"
                    >
                      <Phone className="w-5 h-5" />
                      Call (732) 246-5488
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg border border-gray-100 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy-800 mb-4">
              24/7 Emergency Plumbing Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Plumbing emergencies don&apos;t wait for business hours. Our team is
              available around the clock to handle urgent issues like burst pipes,
              major leaks, and sewer backups.
            </p>
            <a
              href="tel:+17322465488"
              className="inline-flex items-center justify-center gap-2 bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors duration-200 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Emergency: (732) 246-5488
            </a>
          </motion.div>
        </div>
      </section>

      <CTA />
    </>
  );
}
