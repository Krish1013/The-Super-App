'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  MdDashboard,
  MdMovie,
  MdMenu,
  MdClose,
  MdLogout,
} from 'react-icons/md';
import useAppStore from '@/store/useAppStore';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: MdDashboard },
  { href: '/movies', label: 'Movies', icon: MdMovie },
];

/**
 * Sidebar navigation for Dashboard and Movies pages
 */
export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const resetUser = useAppStore((s) => s.resetUser);
  const resetCategories = useAppStore((s) => s.resetCategories);

  const handleLogout = () => {
    resetUser();
    resetCategories();
    window.location.href = '/';
  };

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          fixed top-4 left-4 z-50
          lg:hidden
          w-10 h-10 rounded-xl
          bg-[#2A2A3C] hover:bg-[#3A3A4C]
          flex items-center justify-center
          text-white
          transition-colors
          focus:outline-none
        "
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        {isOpen ? <MdClose className="w-6 h-6" /> : <MdMenu className="w-6 h-6" />}
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 lg:w-20 xl:w-64
          bg-[#16162A] border-r border-gray-800/50
          flex flex-col
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="p-6 lg:p-4 xl:p-6">
          <h2
            className="text-xl font-bold text-green-500 lg:text-center xl:text-left"
            style={{ fontStyle: 'italic' }}
          >
            <span className="lg:hidden xl:inline">Super app</span>
            <span className="hidden lg:inline xl:hidden">SA</span>
          </h2>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 space-y-1" role="navigation" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3
                  px-4 py-3 rounded-xl
                  text-sm font-medium
                  transition-all duration-200
                  lg:justify-center xl:justify-start
                  focus:outline-none focus:ring-2 focus:ring-green-500
                  ${
                    isActive
                      ? 'bg-green-600/15 text-green-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="lg:hidden xl:inline">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 w-1 h-8 bg-green-500 rounded-r-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-800/50">
          <button
            onClick={handleLogout}
            className="
              flex items-center gap-3 w-full
              px-4 py-3 rounded-xl
              text-sm font-medium text-gray-400
              hover:text-red-400 hover:bg-red-500/10
              transition-all duration-200
              lg:justify-center xl:justify-start
              focus:outline-none
            "
          >
            <MdLogout className="w-5 h-5 flex-shrink-0" />
            <span className="lg:hidden xl:inline">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
