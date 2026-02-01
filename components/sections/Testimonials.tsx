'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    author: 'Emily Sanchez',
    role: 'Landlord',
    content:
      'As a landlord, I rely on Bob Blaine Plumbing & Heating for all my properties. They are always prompt, professional, and get the job done right the first time. Their 24/7 emergency services have been a lifesaver more than once.',
    rating: 5,
  },
  {
    author: 'Michael Chen',
    role: 'Business Owner',
    content:
      "We've been using Bob Blaine Plumbing & Heating for our commercial property for years. Their licensed and insured technicians have handled everything from clogged drains to water heater repairs quickly and efficiently. I highly recommend their reliable services.",
    rating: 5,
  },
  {
    author: 'Samantha Nguyen',
    role: 'Homeowner',
    content:
      "I called Bob Blaine Plumbing & Heating for a leaky faucet and they had it fixed the same day. Their technician was courteous, knowledgeable, and took the time to explain the issue. I'm so grateful for their prompt and affordable service.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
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
            What Our Clients Say
          </h2>
          <p className="text-gray-600 text-lg">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers
            have to say about our services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
            >
              <Quote className="w-10 h-10 text-accent-500 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="border-t border-gray-100 pt-4">
                <p className="font-semibold text-navy-800">{testimonial.author}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
