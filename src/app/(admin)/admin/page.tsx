import React from 'react';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-display">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">Welcome back, Admin</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats Card 1 */}
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm font-medium text-gray-400 mb-1">Total Architects</div>
          <div className="text-3xl font-bold">124</div>
          <div className="text-xs text-lime mt-2">+12 this month</div>
        </div>
        
        {/* Stats Card 2 */}
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm font-medium text-gray-400 mb-1">Upcoming Events</div>
          <div className="text-3xl font-bold">5</div>
          <div className="text-xs text-lime mt-2">Next event in 3 days</div>
        </div>

        {/* Stats Card 3 */}
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm font-medium text-gray-400 mb-1">Unread Inquiries</div>
          <div className="text-3xl font-bold">12</div>
          <div className="text-xs text-error mt-2">Requires attention</div>
        </div>

        {/* Stats Card 4 */}
        <div className="glass-panel rounded-xl p-6">
          <div className="text-sm font-medium text-gray-400 mb-1">Active Ads</div>
          <div className="text-3xl font-bold">8</div>
          <div className="text-xs text-gray-400 mt-2">Running smoothly</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass-panel rounded-xl p-6 min-h-[300px]">
          <h2 className="text-xl font-bold mb-4 border-b border-white/10 pb-2">Recent Activity</h2>
          <ul className="space-y-4">
            <li className="flex gap-3 text-sm">
              <span className="w-2 h-2 rounded-full bg-lime mt-1.5"></span>
              <div>
                <span className="font-medium">Rajesh Sharma</span> registered as an architect
                <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
              </div>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></span>
              <div>
                <span className="font-medium">New Event</span> created: "Sustainable Materials Workshop"
                <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
              </div>
            </li>
            <li className="flex gap-3 text-sm">
              <span className="w-2 h-2 rounded-full bg-error mt-1.5"></span>
              <div>
                <span className="font-medium">New Inquiry</span> from Amit Patel
                <div className="text-xs text-gray-500 mt-1">1 day ago</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
