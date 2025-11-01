/**
 * Vitest Global Setup
 *
 * This file runs before all test suites and configures the test environment.
 */

import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Cleanup after each test
afterEach(() => {
  cleanup()
})

// Mock environment variables for testing
process.env.NODE_ENV = 'test'
process.env.DATABASE_URL = 'postgresql://postgres:postgres@localhost:5432/cox_house_cup'
process.env.NEXTAUTH_SECRET = 'test-secret-key-for-testing-only'
process.env.NEXTAUTH_URL = 'http://localhost:3000'

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}))

// Mock NextAuth
vi.mock('next-auth/react', () => ({
  useSession: () => ({
    data: {
      user: {
        id: 'test-user-id',
        name: 'Test User',
        email: 'test@example.com',
        role: 'CHILD',
      },
    },
    status: 'authenticated',
  }),
  signIn: vi.fn(),
  signOut: vi.fn(),
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}))

// Extend Vitest matchers with jest-dom
expect.extend({})

// Global test utilities
global.testUtils = {
  // Add any global test utilities here
  mockUser: (role: 'PARENT' | 'CHILD' = 'CHILD') => ({
    id: 'test-user-id',
    name: 'Test User',
    email: 'test@example.com',
    role,
    houseTheme: 'GRYFFINDOR',
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
}

// Declare global types
declare global {
  var testUtils: {
    mockUser: (role?: 'PARENT' | 'CHILD') => any
  }
}
