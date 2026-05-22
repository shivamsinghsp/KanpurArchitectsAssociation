import React from 'react';
import { getInquiries, markInquiryAsRead, deleteInquiry } from '@/app/actions/inquiryActions';
import { Mail, MailOpen, Trash2, Clock } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export const dynamic = 'force-dynamic';

export default async function InquiriesPage() {
  const inquiries = await getInquiries();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold font-display text-charcoal">Inquiries</h1>
          <p className="text-sm text-gray-500 mt-1">Manage contact form submissions</p>
        </div>
      </div>

      <div className="space-y-4">
        {inquiries.length === 0 ? (
          <div className="bg-white rounded-xl border border-black/5 p-12 text-center text-[#867C7D]">
            <Mail size={48} className="mx-auto mb-4 opacity-20" />
            <h3 className="font-display text-xl text-charcoal mb-2">No Inquiries Yet</h3>
            <p className="text-sm">When users submit the contact form, their messages will appear here.</p>
          </div>
        ) : (
          inquiries.map((inquiry: any) => (
            <div 
              key={inquiry.id} 
              className={`bg-white rounded-xl border p-6 transition-all ${
                inquiry.status === 'unread' ? 'border-[#B78B5A] shadow-md' : 'border-black/5 opacity-70'
              }`}
            >
              <div className="flex justify-between items-start gap-4 mb-4">
                <div className="flex gap-4">
                  <div className={`mt-1 ${inquiry.status === 'unread' ? 'text-[#B78B5A]' : 'text-gray-400'}`}>
                    {inquiry.status === 'unread' ? <Mail size={24} /> : <MailOpen size={24} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-charcoal">{inquiry.subject}</h3>
                    <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                      <span className="font-medium text-charcoal">{inquiry.name}</span>
                      <span>&bull;</span>
                      <a href={`mailto:${inquiry.email}`} className="text-blue-500 hover:underline">{inquiry.email}</a>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-xs">
                        <Clock size={12} />
                        {new Date(inquiry.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {inquiry.status === 'unread' && (
                    <form action={async () => {
                      "use server";
                      await markInquiryAsRead(inquiry.id);
                    }}>
                      <button className="px-4 py-2 bg-[#F5F0EB] text-[#867C7D] text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-[#867C7D] hover:text-white transition-colors">
                        Mark as Read
                      </button>
                    </form>
                  )}
                  <form action={async () => {
                    "use server";
                    await deleteInquiry(inquiry.id);
                  }}>
                    <button className="p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </form>
                </div>
              </div>
              
              <div className="pl-10">
                <div className="bg-[#F5F0EB]/50 p-4 rounded-xl text-sm text-[#7A7275] whitespace-pre-wrap leading-relaxed border border-black/5">
                  {inquiry.message}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
