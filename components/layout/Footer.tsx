import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const navigation = {
  services: [
    { name: 'Pipe Repair', href: '/services#pipe-repair' },
    { name: 'Drain Cleaning', href: '/services#drain-cleaning' },
    { name: 'Water Heater Maintenance', href: '/services#water-heater' },
    { name: 'Leak Detection', href: '/services#leak-detection' },
    { name: 'All Services', href: '/services' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Work', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-navy-800 font-serif font-bold text-xl">BB</span>
              </div>
              <div>
                <p className="font-serif font-bold text-white text-lg leading-tight">
                  Bob Blaine
                </p>
                <p className="text-sm text-gray-300">Plumbing & Heating</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Family-owned business with over 12 years of experience providing
              exceptional plumbing and heating services.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-accent-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
              <Clock className="w-4 h-4" />
              24/7 Emergency Service
            </div>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+17322465488"
                  className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  (732) 246-5488
                </a>
              </li>
              <li>
                <a
                  href="mailto:test@gmail.com"
                  className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  test@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-300 text-sm">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>
                    North Brunswick Township, NJ 08902
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Bob Blaine Plumbing & Heating. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Licensed & Insured | Serving New Jersey
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
