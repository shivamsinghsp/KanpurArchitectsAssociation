import React from 'react';
import { getDashboardStats } from '@/app/actions/dashboardActions';
import { formatDistanceToNow } from 'date-fns';

export default async function AdminDashboard() {
  const { stats, activity } = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-display text-charcoal">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">Welcome back, Admin</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats Card 1 */}
        <div className="bg-white rounded-xl p-6 border border-black/5 shadow-sm">
          <div className="text-sm font-medium text-gray-400 mb-1">Total Architects</div>
          <div className="text-3xl font-bold text-charcoal">{stats.architectCount}</div>
          <div className="text-xs text-lime mt-2">Registered on platform</div>
        </div>
        
        {/* Stats Card 2 */}
        <div className="bg-white rounded-xl p-6 border border-black/5 shadow-sm">
          <div className="text-sm font-medium text-gray-400 mb-1">Upcoming Events</div>
          <div className="text-3xl font-bold text-charcoal">{stats.eventCount}</div>
          <div className="text-xs text-blue-500 mt-2">Scheduled in future</div>
        </div>

        {/* Stats Card 3 */}
        <div className="bg-white rounded-xl p-6 border border-black/5 shadow-sm">
          <div className="text-sm font-medium text-gray-400 mb-1">Unread Inquiries</div>
          <div className="text-3xl font-bold text-charcoal">{stats.unreadInquiries}</div>
          {stats.unreadInquiries > 0 ? (
            <div className="text-xs text-error mt-2 font-medium">Requires attention</div>
          ) : (
            <div className="text-xs text-lime mt-2">All caught up!</div>
          )}
        </div>

        {/* Stats Card 4 */}
        <div className="bg-white rounded-xl p-6 border border-black/5 shadow-sm">
          <div className="text-sm font-medium text-gray-400 mb-1">Active Ads</div>
          <div className="text-3xl font-bold text-charcoal">{stats.adCount}</div>
          <div className="text-xs text-[#B78B5A] mt-2">Running smoothly</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl p-6 border border-black/5 shadow-sm min-h-[300px]">
          <h2 className="text-xl font-bold mb-6 border-b border-black/5 pb-3 text-charcoal">Recent Activity</h2>
          
          {activity.length === 0 ? (
            <div className="text-sm text-gray-400 text-center py-8">No recent activity found.</div>
          ) : (
            <ul className="space-y-5">
              {activity.map((item, idx) => (
                <li key={idx} className="flex gap-4 text-sm items-start">
                  <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${item.color}`}></span>
                  <div>
                    <span className="font-medium text-charcoal">{item.title}</span>
                    <div className="text-xs text-gray-400 mt-1">
                      {formatDistanceToNow(new Date(item.date || 0), { addSuffix: true })}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
