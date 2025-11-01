import { Header } from '@/components/layout/Header';
import { Navigation } from '@/components/layout/Navigation';

export default function TestDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        username="alice"
        role="CHILD"
        points={100}
      />
      <div className="flex">
        <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-4">
          <Navigation userRole="CHILD" />
        </aside>
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Test Dashboard</h1>
              <p className="text-gray-600 mt-2">Testing Header and Navigation components</p>
            </div>

            <div className="grid gap-6">
              {/* Header Features */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Header Component</h2>
                <ul className="space-y-2 text-gray-600">
                  <li>✅ Logo and branding</li>
                  <li>✅ User info: alice (CHILD)</li>
                  <li>✅ Points display: 100 points</li>
                  <li>✅ Role badge with icon</li>
                  <li>✅ Logout button (try clicking it!)</li>
                  <li>✅ Sticky positioning (scroll to test)</li>
                </ul>
              </div>

              {/* Navigation Features */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Navigation Component</h2>
                <ul className="space-y-2 text-gray-600">
                  <li>✅ Role-aware menu (Child view)</li>
                  <li>✅ Active state highlighting</li>
                  <li>✅ SVG icons for each item</li>
                  <li>✅ Hover effects</li>
                  <li>✅ 5 navigation items for children</li>
                </ul>
              </div>

              {/* Try Different Roles */}
              <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
                <h2 className="text-xl font-semibold text-blue-900 mb-4">💡 Try Different Roles</h2>
                <p className="text-blue-800 mb-4">
                  Edit <code className="bg-blue-100 px-2 py-1 rounded">app/test-dashboard/page.tsx</code> and change:
                </p>
                <div className="bg-white rounded p-4 font-mono text-sm">
                  <p className="text-green-600">// For Parent view:</p>
                  <p>username="dad" role="PARENT"</p>
                  <p className="text-gray-400 mt-2">// For Child view:</p>
                  <p>username="alice" role="CHILD" points=&#123;100&#125;</p>
                </div>
              </div>

              {/* Content Filler for Scroll Test */}
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-900">Sample Content Block {i}</h3>
                    <p className="text-gray-600 mt-2">
                      Scroll down to test the sticky header. It should stay at the top of the page.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
