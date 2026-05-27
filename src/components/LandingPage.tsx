/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Category, BusinessListing } from '../types.ts';
import {
  Search,
  MapPin,
  Navigation,
  Smartphone,
  HeartPulse,
  Scale,
  GraduationCap,
  Star,
  ShieldCheck,
  ArrowRight,
  Compass,
  Landmark,
  Building2,
  Hospital,
  Utensils,
  Trees,
  Gamepad2,
  Palmtree,
  Hotel,
  Soup,
  ShoppingBag,
  Pill
} from 'lucide-react';

interface LandingPageProps {
  categories: Category[];
  listings: BusinessListing[];
  onSearch: (query: string, location: string, nearMe: boolean) => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectBusiness: (businessId: string) => void;
  gpsActive: boolean;
  onToggleGps: () => void;
}

export function getCategoryIcon(iconName: string, className = "w-6 h-6") {
  switch (iconName) {
    case 'Smartphone': return <Smartphone className={`${className} text-indigo-600`} />;
    case 'HeartPulse': return <HeartPulse className={`${className} text-rose-600`} />;
    case 'Scale': return <Scale className={`${className} text-amber-600`} />;
    case 'GraduationCap': return <GraduationCap className={`${className} text-sky-600`} />;
    case 'Landmark': return <Landmark className={`${className} text-emerald-600`} />;
    case 'Building2': return <Building2 className={`${className} text-violet-600`} />;
    case 'Hospital': return <Hospital className={`${className} text-red-500`} />;
    case 'Utensils': return <Utensils className={`${className} text-orange-500`} />;
    case 'Trees': return <Trees className={`${className} text-green-600`} />;
    case 'Gamepad2': return <Gamepad2 className={`${className} text-purple-500`} />;
    case 'Palmtree': return <Palmtree className={`${className} text-cyan-500`} />;
    case 'Hotel': return <Hotel className={`${className} text-fuchsia-600`} />;
    case 'Soup': return <Soup className={`${className} text-amber-500`} />;
    case 'ShoppingBag': return <ShoppingBag className={`${className} text-pink-500`} />;
    case 'Pills': return <Pill className={`${className} text-teal-600`} />;
    default: return <Compass className={`${className} text-slate-500`} />;
  }
}

export default function LandingPage({
  categories,
  listings,
  onSearch,
  onSelectCategory,
  onSelectBusiness,
  gpsActive,
  onToggleGps
}: LandingPageProps) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('All India');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location, gpsActive);
  };

  const handleNearMeClick = () => {
    onToggleGps();
    if (!gpsActive) {
      setLocation('Near Me (GPS Activated)');
    } else {
      setLocation('All India');
    }
  };

  // Extract top-rated Prime members to display in the home page spotlight section
  const primeSpotlights = listings
    .filter(item => item.isApproved && item.tier === 'prime')
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div id="landing-page" className="space-y-12 pb-12">
      {/* Hero Search Section */}
      <div className="relative text-center bg-radial from-slate-900 to-slate-950 text-white rounded-3xl py-16 px-6 shadow-xl border border-slate-800 overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
            <ShieldCheck className="w-3.5 h-3.5" /> High-Fidelity Local Directory Simulation
          </span>
          
          <h1 className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-white leading-tight">
            Find the Best Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400">Local Services</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Search India&rsquo;s most comprehensive B2B/B2C index. Supported by real-time ranking scores & Leads alert routing.
          </p>

          {/* Minimalist Front & Center Search Bar */}
          <form id="hero-search-form" onSubmit={handleSubmit} className="bg-slate-900/90 backdrop-blur-md p-2.5 rounded-2xl border border-slate-700 max-w-2xl mx-auto shadow-2xl flex flex-col md:flex-row gap-2">
            
            {/* Location Selector */}
            <div className="flex items-center gap-2 px-3 border-b md:border-b-0 md:border-r border-slate-700 pb-2 md:pb-0 flex-1 relative">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
              <select
                id="select-location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (e.target.value !== 'Near Me (GPS Activated)' && gpsActive) {
                    onToggleGps();
                  }
                }}
                className="bg-transparent text-sm font-medium border-0 focus:ring-0 text-slate-100 outline-none w-full cursor-pointer appearance-none"
              >
                <option value="All India" className="bg-slate-900 text-slate-200">All India</option>
                <option value="Delhi NCR" className="bg-slate-900 text-slate-200">Delhi NCR</option>
                <option value="Mumbai" className="bg-slate-900 text-slate-200">Mumbai</option>
                <option value="Bengaluru" className="bg-slate-900 text-slate-200">Bengaluru</option>
                <option value="Chennai" className="bg-slate-900 text-slate-200">Chennai</option>
                <option value="Kolkata" className="bg-slate-900 text-slate-200">Kolkata</option>
                <option value="Hyderabad" className="bg-slate-900 text-slate-200">Hyderabad</option>
                {gpsActive && (
                  <option value="Near Me (GPS Activated)" className="bg-slate-900 text-slate-200">Near Me (GPS Activated)</option>
                )}
              </select>
              
              {/* Geolocation Button */}
              <button
                type="button"
                id="btn-geolocation-gps"
                onClick={handleNearMeClick}
                title="Locate Me via Simulated GPS"
                className={`p-1.5 rounded-lg transition-all ${
                  gpsActive 
                    ? 'bg-emerald-600/30 text-emerald-400 border border-emerald-500/30' 
                    : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <Navigation className={`w-4 h-4 ${gpsActive ? 'animate-pulse' : ''}`} />
              </button>
            </div>

            {/* Keyword Field */}
            <div className="flex items-center gap-2 px-3 flex-2 min-w-[200px]">
              <Search className="w-5 h-5 text-indigo-400 shrink-0" />
              <input
                type="text"
                id="input-keyword"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Dentists, Appliance stores, Corporate advocates..."
                className="bg-transparent text-sm focus:outline-none w-full text-slate-100 border-0 focus:ring-0"
              />
            </div>

            {/* Search Action Button */}
            <button
              type="submit"
              id="btn-search-submit"
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-sm font-semibold rounded-xl shadow-md transition-all shrink-0 active:scale-95 cursor-pointer"
            >
              Search Index
            </button>
          </form>
          
          <div className="flex items-center justify-center gap-3 text-xs text-slate-400 pt-1">
            <span>Popular Queries:</span>
            <button 
              type="button"
              id="tag-dentists"
              onClick={() => { setQuery('Dentists'); onSearch('Dentists', location, gpsActive); }} 
              className="text-slate-200 hover:text-indigo-400 transition"
            >
              Dentists
            </button>
            <span>&bull;</span>
            <button 
              type="button"
              id="tag-appliance"
              onClick={() => { setQuery('Appliance Store'); onSearch('Appliance Store', location, gpsActive); }} 
              className="text-slate-200 hover:text-indigo-400 transition"
            >
              Home Appliances
            </button>
            <span>&bull;</span>
            <button 
              type="button"
              id="tag-lawyers"
              onClick={() => { setQuery('Lawyers'); onSearch('Lawyers', location, gpsActive); }} 
              className="text-slate-200 hover:text-indigo-400 transition"
            >
              Corporate Attorneys
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Top Categories */}
      <div id="categories-section" className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Explore Categories</h2>
            <p className="text-slate-500 text-xs mt-1">Structured verticals mapping B2B and B2C services in India.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              id={`cat-card-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer flex items-start gap-4"
            >
              <div className="p-3 bg-slate-50 group-hover:bg-indigo-50 rounded-xl transition-all">
                {getCategoryIcon(cat.icon)}
              </div>
              <div className="space-y-1.5 flex-1 select-none">
                <span className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-all flex items-center gap-1">
                  {cat.name} <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </span>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium/Prime Spotlight Members */}
      <div id="premium-spotlight-section" className="space-y-4 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
              <span className="inline-flex p-1 bg-amber-50 border border-amber-200 text-amber-500 rounded-lg"><Star className="w-4 h-4 fill-amber-400" /></span> Featured Prime Members
            </h2>
            <p className="text-slate-500 text-xs mt-1">Top-ranked verified listings highlighting premium local vendors.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {primeSpotlights.map((item) => (
            <div
              key={item.id}
              id={`spotlight-card-${item.id}`}
              onClick={() => onSelectBusiness(item.id)}
              className="bg-white border border-amber-200/80 rounded-2xl overflow-hidden hover:shadow-lg transition-all group cursor-pointer relative"
            >
              {/* Badge Overlay */}
              <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm z-15 select-none">
                <Star className="w-2.5 h-2.5 fill-white" /> Prime Member
              </div>

              {/* Cover Image */}
              <div className="h-40 overflow-hidden bg-slate-100 relative">
                {item.images && item.images.length > 0 ? (
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Smartphone className="w-8 h-8" />
                  </div>
                )}
              </div>

              {/* Profile Brief */}
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
                  <span>{item.neighborhood}</span>
                  <span>&bull;</span>
                  <span>{item.city}</span>
                </div>
                
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition line-clamp-1">
                  {item.name}
                </h3>

                <div className="flex items-center gap-1">
                  <div className="flex items-center bg-amber-50 text-amber-700 text-xs px-1.5 py-0.5 rounded font-extrabold gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    {item.rating.toFixed(1)}
                  </div>
                  <span className="text-slate-400 text-[11px]">({item.reviewCount} customer reviews)</span>
                </div>

                <div className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </div>

                {item.services.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1.5">
                    {item.services.slice(0, 2).map((srv, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-600 text-[9px] px-1.5 py-0.5 rounded">
                        {srv}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
