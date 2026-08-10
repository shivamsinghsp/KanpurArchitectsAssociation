import { connectToDatabase } from "@/lib/db";
import Event from "@/models/Event";
import Link from "next/link";
import { Plus, Edit, Calendar } from "lucide-react";
import { DeleteEventButton } from "@/components/admin/DeleteEventButton";
import { AdminEventsNav } from "@/components/admin/AdminEventsNav";

export const dynamic = "force-dynamic";

export default async function EventsAdminPage() {
  await connectToDatabase();
  const events = await Event.find().sort({ date: -1 }).lean();

  return (
    <div className="animate-in fade-in duration-500">
      <AdminEventsNav />
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-charcoal uppercase tracking-wide">Events Management</h1>
          <p className="text-graphite text-sm mt-1">Manage platform events and schedules.</p>
        </div>
        <Link href="/admin/events/new" className="bg-charcoal text-white px-6 py-3 rounded-xl text-[11px] font-bold tracking-[1.5px] uppercase hover:bg-graphite transition-colors flex items-center justify-center gap-2 shrink-0">
          <Plus size={16} /> Create Event
        </Link>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="bg-[#F5F0EB]/50 border-b border-[#867C7D]/10">
              <th className="p-4 pl-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Event Details</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Date & Time</th>
              <th className="p-4 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase">Category</th>
              <th className="p-4 pr-6 text-[10px] font-bold tracking-[1.5px] text-[#867C7D] uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-10 text-center text-[#867C7D]">
                  No events found. Click &quot;Create Event&quot; to add one.
                </td>
              </tr>
            ) : (
              events.map((ev) => (
                <tr key={ev._id.toString()} className="border-b border-[#867C7D]/5 hover:bg-[#F5F0EB]/30 transition-colors group">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      {ev.coverImage ? (
                        <img src={ev.coverImage} alt={ev.title} className="w-12 h-10 rounded-md object-cover border border-black/5" />
                      ) : (
                        <div className={`w-12 h-10 rounded-md flex items-center justify-center text-white ${ev.gradient}`}>
                          <Calendar size={16} />
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-charcoal">{ev.title}</p>
                        <p className="text-xs text-[#867C7D]">{ev.venue}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-charcoal font-medium">{new Date(ev.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    <p className="text-xs text-[#867C7D]">{ev.time}</p>
                  </td>
                  <td className="p-4">
                    <span className="bg-[#F5F0EB] text-[#867C7D] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-[#867C7D]/10">
                      {ev.category}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/admin/events/${ev._id.toString()}/edit`} className="p-2 text-[#867C7D] hover:text-blue-600 bg-white border border-[#867C7D]/10 rounded-lg shadow-sm flex items-center justify-center">
                        <Edit size={14} />
                      </Link>
                      <DeleteEventButton id={ev._id.toString()} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
