import React from 'react';
import Link from 'next/link';

// Mock data, in production this fetches from /api/architects
const architects = [
  { slug: 'rajesh-sharma', name: 'Rajesh Sharma', city: 'Kanpur', specialty: 'Commercial & Residential' },
  { slug: 'priya-patel', name: 'Priya Patel', city: 'Lucknow', specialty: 'Sustainable Design' },
  { slug: 'amit-kumar', name: 'Amit Kumar', city: 'Kanpur', specialty: 'Urban Planning' },
];

export default function ArchitectsDirectory() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-ivory mb-4">
            Architect <span className="text-lime">Directory</span>
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Find the perfect architect for your next project. Filter by specialty, location, and experience.
          </p>
        </div>
        
        {/* Search & Filter Bar */}
        <div className="glass-panel p-4 rounded-xl mb-12 flex flex-col md:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Search architects by name or firm..." 
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-lime"
          />
          <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ivory focus:outline-none focus:border-lime">
            <option value="">All Specialties</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="sustainable">Sustainable Design</option>
          </select>
          <button className="bg-lime text-charcoal font-semibold px-8 py-3 rounded-lg hover:bg-lime/90 transition-colors">
            Search
          </button>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {architects.map((arch, i) => (
            <Link href={`/architects/${arch.slug}`} key={i}>
              <div className="glass-panel rounded-2xl overflow-hidden group h-full hover:border-lime/50 transition-colors">
                <div className="aspect-[4/3] bg-gray-800 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent opacity-80 z-10"></div>
                  {/* Image placeholder */}
                  <div className="w-full h-full bg-graphite transition-transform duration-500 group-hover:scale-110"></div>
                </div>
                <div className="p-6 relative z-20 -mt-16">
                  <h3 className="text-xl font-bold text-ivory group-hover:text-lime transition-colors">{arch.name}</h3>
                  <p className="text-lime text-sm mb-4">{arch.specialty}</p>
                  <div className="text-gray-400 text-sm flex items-center gap-2">
                    <span>📍 {arch.city}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
