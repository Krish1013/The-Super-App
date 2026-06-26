'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import useAppStore from '@/store/useAppStore';
import Input from '@/components/ui/Input';
import Checkbox from '@/components/ui/Checkbox';

/**
 * Registration form with React Hook Form validation
 * Matches Figma: dark inputs, green CTA, validation error states
 */
export default function RegistrationForm() {
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      name: '',
      username: '',
      email: '',
      mobile: '',
      shareData: false,
    },
  });

  const shareData = watch('shareData');

  const onSubmit = (data) => {
    setUser({
      name: data.name,
      username: data.username,
      email: data.email,
      mobile: data.mobile,
    });
    router.push('/categories');
  };

  const canSubmit = isValid && shareData;

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-full max-w-[400px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      noValidate
    >
      <Input
        id="name"
        placeholder="Name"
        error={errors.name?.message}
        {...register('name', {
          required: 'Name is required',
          minLength: {
            value: 3,
            message: 'Name must be at least 3 characters',
          },
        })}
      />

      <Input
        id="username"
        placeholder="UserName"
        error={errors.username?.message}
        {...register('username', {
          required: 'Username is required',
          pattern: {
            value: /^[a-zA-Z0-9]+$/,
            message: 'Username must be alphanumeric only',
          },
        })}
      />

      <Input
        id="email"
        type="email"
        placeholder="Email"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Please enter a valid email address',
          },
        })}
      />

      <Input
        id="mobile"
        type="tel"
        placeholder="Mobile"
        error={errors.mobile?.message}
        {...register('mobile', {
          required: 'Mobile number is required',
          pattern: {
            value: /^[0-9]{10}$/,
            message: 'Mobile number must be exactly 10 digits',
          },
        })}
      />

      <div className="mt-2">
        <Checkbox
          id="shareData"
          label="Share my registration data with Superapp"
          {...register('shareData')}
        />
      </div>

      <motion.button
        type="submit"
        disabled={!canSubmit}
        className={`
          w-full h-[50px] mt-2
          rounded-lg font-bold text-base tracking-wide
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-[#1E1E2E]
          ${
            canSubmit
              ? 'bg-[#11B800] hover:bg-[#0EA300] text-white shadow-lg shadow-green-600/25 cursor-pointer'
              : 'bg-[#11B800]/40 text-white/60 cursor-not-allowed'
          }
        `}
        whileHover={canSubmit ? { scale: 1.01 } : {}}
        whileTap={canSubmit ? { scale: 0.99 } : {}}
      >
        SIGN UP
      </motion.button>

      <p className="text-xs text-gray-500 text-center leading-relaxed mt-1">
        By clicking on Sign up, you agree to Superapp{' '}
        <span className="text-green-500 cursor-pointer hover:underline">
          Terms and Conditions of Use
        </span>
      </p>
      <p className="text-xs text-gray-500 text-center leading-relaxed">
        To learn more about how Superapp collects, uses, shares and protects
        your personal data please head Superapp{' '}
        <span className="text-green-500 cursor-pointer hover:underline">
          Privacy Policy
        </span>
      </p>
    </motion.form>
  );
}
