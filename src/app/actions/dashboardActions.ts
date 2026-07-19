"use server";

import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import Event from '@/models/Event';
import Ad from '@/models/Ad';
import Inquiry from '@/models/Inquiry';

export async function getDashboardStats() {
  try {
    await connectToDatabase();
    
    const [architectCount, eventCount, adCount, unreadInquiries] = await Promise.all([
      Architect.countDocuments(),
      Event.countDocuments({ date: { $gte: new Date() } }), // upcoming events
      Ad.countDocuments({ isActive: true }),
      Inquiry.countDocuments({ status: 'unread' }),
    ]);

    // Fetch recent activity
    const [recentArchitects, recentEvents, recentInquiries] = await Promise.all([
      Architect.find({}).sort({ createdAt: -1 }).limit(5).select('name createdAt').lean(),
      Event.find({}).sort({ createdAt: -1 }).limit(5).select('title createdAt').lean(),
      Inquiry.find({}).sort({ createdAt: -1 }).limit(5).select('name subject createdAt').lean(),
    ]);

    const activity = [
      ...recentArchitects.map(a => ({
        id: a._id.toString(),
        type: 'architect',
        title: `${a.name} registered as an architect`,
        date: a.createdAt,
        color: 'bg-bronze'
      })),
      ...recentEvents.map(e => ({
        id: e._id.toString(),
        type: 'event',
        title: `New Event created: "${e.title}"`,
        date: e.createdAt,
        color: 'bg-graphite'
      })),
      ...recentInquiries.map(i => ({
        id: i._id.toString(),
        type: 'inquiry',
        title: `New Inquiry from ${i.name}`,
        date: i.createdAt,
        color: 'bg-rose'
      }))
    ].sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()).slice(0, 8); // Top 8 recent

    return {
      stats: {
        architectCount,
        eventCount,
        adCount,
        unreadInquiries,
      },
      activity
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      stats: { architectCount: 0, eventCount: 0, adCount: 0, unreadInquiries: 0 },
      activity: []
    };
  }
}
