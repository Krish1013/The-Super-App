import { motion } from 'framer-motion';
import RegistrationForm from '@/components/forms/RegistrationForm';

/**
 * Registration Page — Route: /
 * Split layout: left hero image + right form panel
 * Matches Figma Page 1 pixel-perfect
 */
export default function RegistrationPage() {
  return (
    <main className="min-h-screen flex flex-col lg:flex-row">
      {/* ─── Left Panel — Hero Image ─────────────────── */}
      <div className="relative lg:w-1/2 min-h-[300px] lg:min-h-screen overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80')",
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />

        {/* Content on image */}
        <div className="relative z-10 flex flex-col justify-end h-full p-8 lg:p-12">
          <motion.h1
            className="text-4xl lg:text-5xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Discover new things on{' '}
            <span className="block">Superapp</span>
          </motion.h1>
        </div>
      </div>

      {/* ─── Right Panel — Registration Form ─────────── */}
      <div className="lg:w-1/2 flex flex-col items-center justify-center bg-[#1E1E2E] px-6 py-12 lg:px-16">
        <div className="w-full max-w-[400px] flex flex-col items-center">
          {/* Logo */}
          <motion.h2
            className="text-3xl lg:text-4xl font-bold text-green-500 mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ fontStyle: 'italic' }}
          >
            Super app
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Create your new account
          </motion.p>

          {/* Form */}
          <RegistrationForm />
        </div>
      </div>
    </main>
  );
}
