'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  User,
} from 'lucide-react';

const navItems = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Courses', icon: BookOpen },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
  { label: 'Profile', icon: User },
];

export default function MobileNav() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <nav className="mobile-nav">
      <ul className="mobile-nav__list">
        {navItems.map((item, index) => (
          <li key={item.label} className="mobile-nav__item">
            <button
              className={`mobile-nav__button ${activeIndex === index ? 'mobile-nav__button--active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={item.label}
              aria-current={activeIndex === index ? 'page' : undefined}
            >
              {activeIndex === index && (
                <motion.div
                  className="mobile-nav__active-bg"
                  layoutId="mobileActiveNav"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <item.icon size={20} />
              <span className="mobile-nav__label">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
