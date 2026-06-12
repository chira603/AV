"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Container } from './Common';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    if (stored === 'light') {
      root.classList.add('theme-light');
    } else if (stored === 'dark') {
      root.classList.add('theme-dark');
    } else {
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      root.classList.add(prefersLight ? 'theme-light' : 'theme-dark');
    }
  }, []);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'Bots', href: '/bots' },
    { label: 'Live Accounts', href: '/live-accounts' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Signals', href: '/signals' },
    { label: 'Backtest', href: '/backtest' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <Container>
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.png" alt="AlgoVortex" width={40} height={40} className="h-10 w-10" />
            <span className="text-2xl font-bold text-white">ALGOVORTEX</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center space-x-6 md:flex">
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link text-gray-300 transition-colors duration-300 hover:text-gold-400"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              aria-label="Toggle theme"
              className="theme-toggle ml-4"
              onClick={() => {
                const root = document.documentElement;
                const isLight = root.classList.contains('theme-light');
                if (isLight) {
                  root.classList.remove('theme-light');
                  root.classList.add('theme-dark');
                  localStorage.setItem('theme', 'dark');
                } else {
                  root.classList.remove('theme-dark');
                  root.classList.add('theme-light');
                  localStorage.setItem('theme', 'light');
                }
              }}
            >
              {/* icons are decorative; show based on current theme */}
              {typeof window !== 'undefined' && document.documentElement.classList.contains('theme-light') ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              aria-label="Toggle theme"
              className="theme-toggle"
              onClick={() => {
                const root = document.documentElement;
                const isLight = root.classList.contains('theme-light');
                if (isLight) {
                  root.classList.remove('theme-light');
                  root.classList.add('theme-dark');
                  localStorage.setItem('theme', 'dark');
                } else {
                  root.classList.remove('theme-dark');
                  root.classList.add('theme-light');
                  localStorage.setItem('theme', 'light');
                }
              }}
            >
              {typeof window !== 'undefined' && document.documentElement.classList.contains('theme-light') ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t border-white/10 py-4 md:hidden">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2 text-gray-300 transition-colors duration-300 hover:text-gold-400"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </Container>
    </nav>
  );
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/50 py-12 backdrop-blur-xl">
      <Container>
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">ALGOVORTEX</h3>
            <p className="text-sm text-gray-400">
              Your Smart Trading Partner. Advanced algorithmic trading solutions for modern traders.
            </p>
            <p className="mt-2 text-xs text-gray-500">© {currentYear} All rights reserved.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Products</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/bots" className="transition-colors hover:text-gold-400">
                  Trading Bots
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition-colors hover:text-gold-400">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/signals" className="transition-colors hover:text-gold-400">
                  Trading Signals
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/backtest" className="transition-colors hover:text-gold-400">
                  Backtest Reports
                </Link>
              </li>
              <li>
                <Link href="/live-accounts" className="transition-colors hover:text-gold-400">
                  Live Accounts
                </Link>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gold-400">
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/contact" className="transition-colors hover:text-gold-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gold-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gold-400">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/10 pt-8">
          <div className="mb-4 flex justify-center space-x-6">
            <a href="#" className="text-gray-400 transition-colors hover:text-gold-400">
              <span className="text-sm">Telegram</span>
            </a>
            <a href="#" className="text-gray-400 transition-colors hover:text-gold-400">
              <span className="text-sm">Instagram</span>
            </a>
            <a href="#" className="text-gray-400 transition-colors hover:text-gold-400">
              <span className="text-sm">Facebook</span>
            </a>
            <a href="#" className="text-gray-400 transition-colors hover:text-gold-400">
              <span className="text-sm">YouTube</span>
            </a>
          </div>
          <p className="text-center text-xs text-gray-500">
            ⚠️ Risk Disclaimer: Trading involves substantial risk. Past performance does not guarantee future results.
          </p>
        </div>
      </Container>
    </footer>
  );
};
