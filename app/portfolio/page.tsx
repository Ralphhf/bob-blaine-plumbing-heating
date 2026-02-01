'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CTA from '@/components/sections/CTA';

const portfolioImages = [
  {
    id: 1,
    src: '/images/portfolio-1.jpg',
    alt: 'Professional pipe work installation',
    caption: 'Commercial Pipe Installation',
  },
  {
    id: 2,
    src: '/images/portfolio-2.jpg',
    alt: 'Heating system maintenance',
    caption: 'Heating System Repair',
  },
  {
    id: 3,
    src: '/images/portfolio-3.jpg',
    alt: 'Luxury faucet installation',
    caption: 'Faucet Installation',
  },
  {
    id: 4,
    src: '/images/portfolio-4.jpg',
    alt: 'Plumbing fixtures',
    caption: 'Fixture Upgrades',
  },
  {
    id: 5,
    src: '/images/portfolio-5.jpg',
    alt: 'Modern faucet setup',
    caption: 'Modern Bathroom Fixtures',
  },
  {
    id: 6,
    src: '/images/portfolio-6.jpg',
    alt: 'Kitchen sink installation',
    caption: 'Kitchen Sink Installation',
  },
  {
    id: 7,
    src: '/images/portfolio-7.jpg',
    alt: 'Bathroom plumbing',
    caption: 'Bathroom Renovation',
  },
  {
    id: 8,
    src: '/images/portfolio-8.jpg',
    alt: 'Commercial plumbing work',
    caption: 'Commercial Installation',
  },
];

export default function PortfolioPage() {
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
              Our Work
            </h1>
            <p className="text-xl text-gray-300">
              Browse our portfolio of completed projects. From residential repairs
              to commercial installations, see the quality work we deliver.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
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
              Project Showcase
            </h2>
            <p className="text-gray-600 text-lg">
              Every project we complete is a testament to our commitment to quality
              and customer satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-xl shadow-md"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-semibold">{image.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-navy-800 mb-2">500+</p>
              <p className="text-gray-600">Projects Completed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-navy-800 mb-2">1000+</p>
              <p className="text-gray-600">Happy Customers</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-navy-800 mb-2">12+</p>
              <p className="text-gray-600">Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-navy-800 mb-2">100%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
