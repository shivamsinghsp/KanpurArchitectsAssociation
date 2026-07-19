import React from 'react';
import { getDashboardStats } from '@/app/actions/dashboardActions';
import { formatDistanceToNow } from 'date-fns';

export default async function AdminDashboard() {
  const { stats, activity } = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
        <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal">Dashboard Overview</h1>
        <div className="text-sm text-graphite">Welcome back, Admin</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <div className="card-surface p-6">
          <div className="text-sm font-medium text-graphite mb-1">Total Architects</div>
          <div className="text-3xl font-bold text-charcoal">{stats.architectCount}</div>
          <div className="text-xs text-bronze mt-2">Registered on platform</div>
        </div>

        <div className="card-surface p-6">
          <div className="text-sm font-medium text-graphite mb-1">Upcoming Events</div>
          <div className="text-3xl font-bold text-charcoal">{stats.eventCount}</div>
          <div className="text-xs text-graphite mt-2">Scheduled in future</div>
        </div>

        <div className="card-surface p-6">
          <div className="text-sm font-medium text-graphite mb-1">Unread Inquiries</div>
          <div className="text-3xl font-bold text-charcoal">{stats.unreadInquiries}</div>
          {stats.unreadInquiries > 0 ? (
            <div className="text-xs text-red-600 mt-2 font-medium">Requires attention</div>
          ) : (
            <div className="text-xs text-bronze mt-2">All caught up!</div>
          )}
        </div>

        <div className="card-surface p-6">
          <div className="text-sm font-medium text-graphite mb-1">Active Ads</div>
          <div className="text-3xl font-bold text-charcoal">{stats.adCount}</div>
          <div className="text-xs text-bronze mt-2">Running smoothly</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4 md:mt-8">
        <div className="card-surface p-6 min-h-[280px]">
          <h2 className="text-xl font-bold mb-6 border-b border-charcoal/5 pb-3 text-charcoal">Recent Activity</h2>

          {activity.length === 0 ? (
            <div className="text-sm text-graphite text-center py-8">No recent activity found.</div>
          ) : (
            <ul className="space-y-5">
              {activity.map((item, idx) => (
                <li key={idx} className="flex gap-4 text-sm items-start">
                  <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${item.color}`}></span>
                  <div>
                    <span className="font-medium text-charcoal">{item.title}</span>
                    <div className="text-xs text-graphite mt-1">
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
