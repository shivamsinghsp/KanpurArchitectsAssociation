import React from 'react';
import Link from 'next/link';
import { Bookmark, Calendar, Settings, LogOut, ChevronRight } from 'lucide-react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db/connect';
import { User } from '@/lib/db/models/User';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('session_token');

  if (!sessionToken) {
    redirect('/login');
  }

  // Assuming session_token contains the user ID in a real JWT implementation. 
  // For now, we mock the DB fetch as this is UI scaffolding.
  let user = {
    phone: '+91 98765 43210',
    role: 'user',
    savedArchitects: 3,
    rsvpedEvents: 1,
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold text-ivory mb-2">My Dashboard</h1>
          <p className="text-gray-400">Manage your saved profiles, event RSVPs, and account settings.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="glass-panel rounded-2xl p-6">
              <div className="w-16 h-16 bg-lime text-charcoal rounded-full flex items-center justify-center text-xl font-bold mb-4">
                U
              </div>
              <h3 className="font-bold text-ivory text-lg">{user.phone}</h3>
              <p className="text-xs text-lime uppercase font-bold tracking-wider mt-1">{user.role}</p>
            </div>

            <nav className="glass-panel rounded-2xl overflow-hidden">
              <ul className="flex flex-col">
                <li>
                  <Link href="/dashboard" className="flex items-center justify-between p-4 bg-white/5 border-l-4 border-lime text-ivory">
                    <span className="flex items-center gap-3"><Bookmark size={18} /> Saved Architects</span>
                    <ChevronRight size={16} className="text-gray-500" />
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/events" className="flex items-center justify-between p-4 hover:bg-white/5 text-gray-400 hover:text-ivory transition-colors">
                    <span className="flex items-center gap-3"><Calendar size={18} /> Event RSVPs</span>
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/settings" className="flex items-center justify-between p-4 hover:bg-white/5 text-gray-400 hover:text-ivory transition-colors">
                    <span className="flex items-center gap-3"><Settings size={18} /> Settings</span>
                  </Link>
                </li>
                <li className="border-t border-white/5">
                  <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 text-red-400 hover:text-red-300 transition-colors">
                    <span className="flex items-center gap-3"><LogOut size={18} /> Log Out</span>
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="glass-panel rounded-2xl p-8 min-h-[500px]">
              <h2 className="text-2xl font-bold text-ivory border-b border-white/10 pb-4 mb-6">Saved Architects</h2>
              
              {user.savedArchitects > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Mock Saved Item */}
                  <div className="border border-white/10 rounded-xl p-5 hover:border-lime/30 transition-all cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-ivory group-hover:text-lime transition-colors">Rajesh Sharma</h3>
                        <p className="text-sm text-lime">Commercial & Residential</p>
                      </div>
                      <Bookmark className="fill-lime text-lime" size={20} />
                    </div>
                    <p className="text-xs text-gray-400 mb-4 line-clamp-2">
                      Specializes in high-end residential and commercial architecture, focusing on energy-efficient designs.
                    </p>
                    <Link href="/architects/rajesh-sharma" className="text-sm text-white font-medium hover:text-lime transition-colors">
                      View Profile →
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-gray-500">
                    <Bookmark size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-ivory mb-2">No saved architects yet</h3>
                  <p className="text-gray-400 text-sm max-w-sm mb-6">
                    Browse our directory and click the bookmark icon to save profiles for easy access later.
                  </p>
                  <Link href="/architects" className="px-6 py-2.5 bg-lime text-charcoal font-bold rounded-full text-sm hover:bg-lime/90 transition-colors">
                    Browse Directory
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
