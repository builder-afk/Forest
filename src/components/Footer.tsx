import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const BENEFITS = [
  { icon: 'autorenew', title: 'Subscribe & save', text: 'Get 15% off when you set up regular deliveries.' },
  { icon: 'storefront', title: 'Everything in one place', text: 'Powders, bars, oats and drinks from many shops and brands.' },
  { icon: 'published_with_changes', title: '30-day taste guarantee', text: "Don't like the taste? Get a full refund within 30 days." },
  { icon: 'local_shipping', title: 'Free shipping', text: 'On all orders over ₹999.' }
];

const SHOP_LINKS = [
  ['powders', 'Protein Powders'],
  ['bars', 'Protein Bars'],
  ['snacks', 'Snacks'],
  ['oats', 'High-Protein Oats'],
  ['pre-workout', 'Pre-Workout & Creatine'],
  ['all', 'All Products']
];

const PAGE_LINKS = [
  ['account', 'My Account'],
  ['partner-storefront', 'Shops & Brands'],
  ['partner-dashboard', 'Sell With Us']
] as const;

const linkClass = 'text-neutral-400 hover:text-white text-left cursor-pointer transition-colors';
const headingClass = 'text-base font-semibold text-white mb-4';

export const Footer: React.FC = () => {
  const { setCurrentView, setSelectedCategoryFilter, setSearchQuery, showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Thanks for signing up! Your 15% off code is APEXVIP', 'volt');
      setEmail('');
    }
  };

  return (
    <footer className="w-full">
      <div className="bg-white border-t border-neutral-200 py-10 px-4 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {BENEFITS.map((item) => (
          <div key={item.title} className="flex items-start gap-3">
            <span className="material-symbols-outlined text-3xl shrink-0">{item.icon}</span>
            <div>
              <h4 className="text-base font-semibold">{item.title}</h4>
              <p className="text-sm text-neutral-600 mt-0.5">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-lime-50 border-y border-lime-200 py-10 px-4 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h3 className="font-condensed uppercase text-3xl sm:text-4xl">Get 15% off your first order</h3>
          <p className="text-base text-neutral-700 mt-2">
            Your code arrives right away, and you'll hear first about new products. Unsubscribe any time.
          </p>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full max-w-lg">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 h-12 px-4 bg-white text-base placeholder:text-neutral-500 border border-neutral-300 focus:border-black rounded-lg outline-none"
            placeholder="Enter your email"
            aria-label="Email address"
            type="email"
            required
          />
          <button
            type="submit"
            className="h-12 px-6 bg-black hover:bg-neutral-800 text-white text-base font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors"
          >
            Get 15% off
          </button>
        </form>
      </div>

      <div className="bg-black text-white px-4 md:px-8">
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          <div>
            <img
              src="/images/brand/the-protein-forest-logo.png"
              alt="The Protein Forest"
              className="h-16 w-auto rounded-lg mb-4"
            />
            <p className="text-neutral-400 leading-relaxed max-w-xs">
              The Protein Forest brings protein powders, bars, oats and healthy drinks from different shops and brands
              together in one place, so you can compare them and order what suits you.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-11 h-11 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="w-11 h-11 rounded-full bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h5 className={headingClass}>Shop</h5>
            <ul className="space-y-3">
              {SHOP_LINKS.map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategoryFilter(id);
                      setCurrentView('catalog');
                    }}
                    className={linkClass}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className={headingClass}>Support</h5>
            <ul className="space-y-3">
              {PAGE_LINKS.map(([view, label]) => (
                <li key={label}>
                  <button onClick={() => setCurrentView(view)} className={linkClass}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className={headingClass}>Get in touch</h5>
            <dl className="space-y-4">
              <div>
                <dt className="text-neutral-400">Help with an order</dt>
                <dd>
                  <a href="mailto:support@theproteinforest.com" className="hover:underline break-all">
                    support@theproteinforest.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-neutral-400">Work with us</dt>
                <dd>
                  <a href="mailto:partners@theproteinforest.com" className="hover:underline break-all">
                    partners@theproteinforest.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-neutral-400">Working hours</dt>
                <dd>10am to 6pm IST, Monday to Saturday</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="border-t border-neutral-800 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-neutral-400">
          <span>© 2026 The Protein Forest. All rights reserved.</span>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="mr-1">Pay using</span>
            {['Visa', 'Mastercard', 'Amex', 'UPI', 'GPay', 'Paytm'].map((method) => (
              <span key={method} className="px-2.5 py-1 bg-neutral-800 text-white text-xs font-medium rounded-md">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
