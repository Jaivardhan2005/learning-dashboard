'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import type { NavItem } from '@/lib/supabase/types';

const navItems: (NavItem & { lucideIcon: React.ComponentType<{ size?: number }> })[] = [
  { label: 'Dashboard', icon: 'LayoutDashboard', href: '/', lucideIcon: LayoutDashboard },
  { label: 'Courses', icon: 'BookOpen', href: '/courses', lucideIcon: BookOpen },
  { label: 'Analytics', icon: 'BarChart3', href: '/analytics', lucideIcon: BarChart3 },
  { label: 'Settings', icon: 'Settings', href: '/settings', lucideIcon: Settings },
  { label: 'Profile', icon: 'User', href: '/profile', lucideIcon: User },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.nav
      className="sidebar"
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <GraduationCap size={28} className="sidebar__logo-icon" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                className="sidebar__logo-text"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                LearnHub
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button
          className="sidebar__toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <ul className="sidebar__nav-list">
        {navItems.map((item, index) => (
          <li key={item.label} className="sidebar__nav-item">
            <button
              className="sidebar__nav-button"
              onClick={() => setActiveIndex(index)}
              aria-current={activeIndex === index ? 'page' : undefined}
            >
              {activeIndex === index && (
                <motion.div
                  className="sidebar__active-bg"
                  layoutId="activeNavBg"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <item.lucideIcon size={20} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    className="sidebar__nav-label"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar__footer">
        <div className="sidebar__user">
          <div className="sidebar__avatar">A</div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                className="sidebar__user-info"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="sidebar__user-name">Alex Chen</span>
                <span className="sidebar__user-role">Pro Student</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}
