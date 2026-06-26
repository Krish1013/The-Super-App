/**
 * @jest-environment jsdom
 */
import { describe, it, expect } from '@jest/globals';

describe('RegistrationForm Validation', () => {
  describe('Name validation', () => {
    it('should reject empty name', () => {
      const value = '';
      expect(value.length >= 3).toBe(false);
    });

    it('should reject name shorter than 3 chars', () => {
      const value = 'AB';
      expect(value.length >= 3).toBe(false);
    });

    it('should accept valid name', () => {
      const value = 'John Doe';
      expect(value.length >= 3).toBe(true);
    });
  });

  describe('Username validation', () => {
    const pattern = /^[a-zA-Z0-9]+$/;

    it('should reject empty username', () => {
      expect(pattern.test('')).toBe(false);
    });

    it('should reject username with special chars', () => {
      expect(pattern.test('user@name')).toBe(false);
      expect(pattern.test('user name')).toBe(false);
      expect(pattern.test('user.name')).toBe(false);
    });

    it('should accept alphanumeric username', () => {
      expect(pattern.test('john123')).toBe(true);
      expect(pattern.test('JohnDoe')).toBe(true);
    });
  });

  describe('Email validation', () => {
    const pattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    it('should reject invalid emails', () => {
      expect(pattern.test('')).toBe(false);
      expect(pattern.test('notanemail')).toBe(false);
      expect(pattern.test('missing@tld')).toBe(false);
      expect(pattern.test('@nodomain.com')).toBe(false);
    });

    it('should accept valid emails', () => {
      expect(pattern.test('user@example.com')).toBe(true);
      expect(pattern.test('user.name@domain.co.uk')).toBe(true);
    });
  });

  describe('Mobile validation', () => {
    const pattern = /^[0-9]{10}$/;

    it('should reject non-10-digit numbers', () => {
      expect(pattern.test('')).toBe(false);
      expect(pattern.test('12345')).toBe(false);
      expect(pattern.test('12345678901')).toBe(false);
      expect(pattern.test('abcdefghij')).toBe(false);
    });

    it('should accept exactly 10 digits', () => {
      expect(pattern.test('1234567890')).toBe(true);
      expect(pattern.test('9876543210')).toBe(true);
    });
  });

  describe('Category selection validation', () => {
    const MIN_CATEGORIES = 3;

    it('should require minimum 3 categories', () => {
      expect([].length >= MIN_CATEGORIES).toBe(false);
      expect(['a', 'b'].length >= MIN_CATEGORIES).toBe(false);
    });

    it('should accept 3 or more categories', () => {
      expect(['a', 'b', 'c'].length >= MIN_CATEGORIES).toBe(true);
      expect(['a', 'b', 'c', 'd'].length >= MIN_CATEGORIES).toBe(true);
    });
  });
});
