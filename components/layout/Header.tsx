'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">BB</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-serif font-bold text-navy-800 text-lg leading-tight">
                  Bob Blaine
                </p>
                <p className="text-sm text-gray-600">Plumbing & Heating</p>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-navy-700 font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+17322465488"
              className="flex items-center gap-2 text-navy-700 font-semibold"
            >
              <Phone className="w-5 h-5" />
              (732) 246-5488
            </a>
            <Link
              href="/contact"
              className="bg-navy-800 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-navy-900 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Get a Quote
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100">
            <div className="flex flex-col gap-2 pt-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="tel:+17322465488"
                className="flex items-center gap-2 px-4 py-2 text-navy-700 font-semibold"
              >
                <Phone className="w-5 h-5" />
                (732) 246-5488
              </a>
              <Link
                href="/contact"
                className="mx-4 mt-2 bg-navy-800 text-white px-6 py-2.5 rounded-lg font-medium text-center hover:bg-navy-900 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
