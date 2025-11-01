import { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Login - Cox House Cup',
  description: 'Sign in to your account',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Cox House Cup</h1>
          <p className="text-gray-600 mt-2">
            Gamified Family Chore Tracking
          </p>
        </div>

        {/* Login Form */}
        <LoginForm />

        {/* Demo Credentials */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-900 mb-2">
              Demo Accounts:
            </p>
            <div className="text-xs text-blue-800 space-y-1">
              <p>
                <strong>Parent:</strong> dad / password123
              </p>
              <p>
                <strong>Parent:</strong> mom / password123
              </p>
              <p>
                <strong>Child:</strong> alice / password123 (100 pts)
              </p>
              <p>
                <strong>Child:</strong> bob / password123
              </p>
              <p>
                <strong>Child:</strong> charlie / password123
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
