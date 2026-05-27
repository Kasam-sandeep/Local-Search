/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BusinessListing, Category, SubCategory } from '../types.ts';
import { getHaversineDistance, METROPOLIS_CENTER } from '../data.ts';
import { getCategoryIcon } from './LandingPage.tsx';
import { Star, MapPin, Search, Compass, Sparkles, Filter, ShieldCheck, Mail, Phone, Calendar, ArrowUpRight, Award, PlusCircle, CheckCircle, Map, Info } from 'lucide-react';

interface SearchPageProps {
  categories: Category[];
  subcategories: SubCategory[];
  listings: BusinessListing[];
  selectedCategoryId: string;
  selectedSubCategoryId: string;
  searchQuery: string;
  activeLocation: string;
  gpsActive: boolean;
  onSelectBusiness: (businessId: string) => void;
  onSubmitInquiry: (listingId: string, businessName: string, name: string, phone: string, email: string, message: string) => void;
  onClearFilters: () => void;
}

export default function SearchPage({
  categories,
  subcategories,
  listings,
  selectedCategoryId,
  selectedSubCategoryId,
  searchQuery,
  activeLocation,
  gpsActive,
  onSelectBusiness,
  onSubmitInquiry,
  onClearFilters
}: SearchPageProps) {
  // Filter States
  const [minRating, setMinRating] = useState<number>(0);
  const [maxDistance, setMaxDistance] = useState<number>(9999); // km
  const [primeOnly, setPrimeOnly] = useState<boolean>(false);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [selectedCatFilter, setSelectedCatFilter] = useState<string>(selectedCategoryId);
  const [selectedSubCatFilter, setSelectedSubCatFilter] = useState<string>(selectedSubCategoryId);
  const [textSearch, setTextSearch] = useState<string>(searchQuery);
  const [showFormulaDetails, setShowFormulaDetails] = useState<boolean>(false);

  // Lead modal state
  const [inquiringBusiness, setInquiringBusiness] = useState<{ id: string; name: string } | null>(null);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadMsg, setLeadMsg] = useState('Interested in your corporate and domestic services. Please give quote.');
  const [leadSuccessMsg, setLeadSuccessMsg] = useState('');

  // Handle lead submission
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) {
      alert('Please fill out Name and Phone fields.');
      return;
    }
    if (inquiringBusiness) {
      onSubmitInquiry(inquiringBusiness.id, inquiringBusiness.name, leadName, leadPhone, leadEmail, leadMsg);
      setLeadSuccessMsg(`Lead submitted! Alert sent to ${inquiringBusiness.name} Prime system.`);
      setTimeout(() => {
        setInquiringBusiness(null);
        setLeadSuccessMsg('');
        setLeadName('');
        setLeadPhone('');
        setLeadEmail('');
      }, 2500);
    }
  };

  // Filter & Rank Logic based on specifications
  const activeSubcats = subcategories.filter(sub => !selectedCatFilter || sub.categoryId === selectedCatFilter);

  const processedListings = listings
    .filter(item => {
      // Must be approved by Admin
      if (!item.isApproved) return false;

      // Category filter match
      if (selectedCatFilter && item.categoryId !== selectedCatFilter) return false;

      // Subcategory filter match
      if (selectedSubCatFilter && item.subCategoryId !== selectedSubCatFilter) return false;

      // Subscriptions toggle matches
      if (primeOnly && item.tier !== 'prime') return false;

      // Verified check match
      if (verifiedOnly && !item.isVerified) return false;

      // Min rating check
      if (item.rating < minRating) return false;

      // Text query match
      if (textSearch.trim()) {
        const query = textSearch.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesServices = item.services.some(s => s.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesServices) return false;
      }

      // Location Filter matches (if user selected neighborhood, limit only to that hood)
      if (activeLocation && activeLocation !== 'All India' && !activeLocation.startsWith('Near Me')) {
        if (item.neighborhood !== activeLocation) return false;
      }

      // Proximity range filter (always available, if gps is off, treat base distance from centerpiece center)
      const distance = getHaversineDistance(METROPOLIS_CENTER.lat, METROPOLIS_CENTER.lng, item.lat, item.lng);
      if (maxDistance !== 9999 && distance > maxDistance) return false;

      return true;
    })
    .map(item => {
      // Haversine physical distance from the India center or user mock position
      const distance = getHaversineDistance(METROPOLIS_CENTER.lat, METROPOLIS_CENTER.lng, item.lat, item.lng);
      
      // Exact specification algorithm score:
      // Prime tier weights 1000 points. Free tier weights 100 points.
      // Every rating point has heavy influence (50 pts).
      // Review volume indicates community trust (2 pts per review).
      // Distance penalizes slightly by 15 points per kilometer for high localized routing!
      const tierWeight = item.tier === 'prime' ? 5 : 1;
      const baseScore = (tierWeight * 1000) + (item.rating * 50) + (item.reviewCount * 2);
      const score = Number((baseScore - (distance * 15)).toFixed(1));

      return {
        ...item,
        distance,
        score
      };
    })
    // Sort based on specification: Prime listings prioritized, then distance / rating scores
    .sort((a, b) => b.score - a.score);

  return (
    <div id="search-results-page" className="space-y-6">
      
      {/* Dynamic Filter / Search Summary bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div id="search-summary-text" className="space-y-1 text-center md:text-left">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Index Query matching listings</p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <h1 className="text-lg font-bold text-slate-800">
              {processedListings.length} results matching &ldquo;{textSearch || 'All Categories'}&rdquo;
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
              Location: {activeLocation}
            </span>
          </div>
        </div>

        {/* Dynamic score algorithm guide toggle */}
        <button
          onClick={() => setShowFormulaDetails(!showFormulaDetails)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700 hover:bg-indigo-100 transition"
        >
          <Compass className="w-4 h-4 animate-spin-slow" /> 
          {showFormulaDetails ? 'Hide Ranking Math Analysis' : 'Show Score Formula Breakdown'}
        </button>
      </div>

      {/* Interactive visual breakdown of the ranking score */}
      {showFormulaDetails && (
        <div id="algorithm-breakdown-box" className="p-5 bg-gradient-to-r from-indigo-50 to-sky-50 border border-indigo-150 rounded-2xl">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mb-2">
            <Sparkles className="w-4.5 h-4.5 text-indigo-600" /> Active Search Sorting Weight Breakdown
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
            This platform uses a multi-variable distance & quality normalization scorer:
            <code className="block mt-2 p-2 bg-white rounded-lg border border-slate-200 font-mono text-indigo-700 text-center">
              Score = (Subscription Tier Constant × 1000) + (Rating value × 50) + (Review Volume × 2) - (Distance km × 15)
            </code>
            Under our database model guidelines, <strong>Prime listings are weighted by 5x (5000pts)</strong> relative to Basic listings (1000pts), putting vetted partners on top of physical proximity lists.
          </p>
        </div>
      )}

      {/* Split Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Filter Control Sidebar Panel */}
        <div id="filtering-panel" className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-200 space-y-6">
          <div className="flex items-center justify-between border-b pb-3 border-slate-100">
            <span id="filters-sidebar-header" className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-slate-500" /> Refined Filters
            </span>
            <button
              onClick={() => {
                setMinRating(0);
                setMaxDistance(9999);
                setPrimeOnly(false);
                setVerifiedOnly(false);
                setSelectedCatFilter('');
                setSelectedSubCatFilter('');
                setTextSearch('');
                onClearFilters();
              }}
              className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Quick Category Multi Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vertical Category</label>
            <select
              value={selectedCatFilter}
              onChange={(e) => {
                setSelectedCatFilter(e.target.value);
                setSelectedSubCatFilter('');
              }}
              className="w-full text-xs font-medium border border-slate-200 text-slate-700 rounded-lg p-2.5 focus:border-indigo-400 focus:outline-none bg-slate-50"
            >
              <option value="">All Verticals</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Subcategories dependent dropdown */}
          {selectedCatFilter && (
            <div className="space-y-2 animate-fade-in">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subcategory</label>
              <select
                value={selectedSubCatFilter}
                onChange={(e) => setSelectedSubCatFilter(e.target.value)}
                className="w-full text-xs font-medium border border-slate-200 text-slate-700 rounded-lg p-2.5 focus:border-indigo-400 focus:outline-none bg-slate-50"
              >
                <option value="">All Services</option>
                {activeSubcats.map(sc => (
                  <option key={sc.id} value={sc.id}>{sc.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Text Search Input within Sidebar */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Refine Keyword</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={textSearch}
                onChange={(e) => setTextSearch(e.target.value)}
                placeholder="type to query..."
                className="w-full pl-9 text-xs border border-slate-200 rounded-lg p-2.5 focus:border-indigo-400 focus:outline-none bg-slate-50 text-slate-800"
              />
            </div>
          </div>

          {/* Dynamic Distance Range */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-500 uppercase tracking-wider">Maximum Distance</label>
              <span className="font-mono text-indigo-600 font-semibold">
                {maxDistance === 9999 ? 'Unlimited' : `< ${maxDistance} km`}
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="5"
              step="0.2"
              value={maxDistance === 9999 ? 5 : maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              disabled={maxDistance === 9999 && !gpsActive}
              className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            {maxDistance !== 9999 && (
              <button
                onClick={() => setMaxDistance(9999)}
                className="text-[10px] text-slate-400 block hover:text-slate-600"
              >
                Clear Proximity Barrier
              </button>
            )}
          </div>

          {/* Rating filter radio deck */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Minimum Star Rating</label>
            <div className="space-y-1.5">
              {[0, 4.5, 4.0, 3.5].map((val) => (
                <label key={val} className="flex items-center gap-2 text-xs text-slate-600 font-medium cursor-pointer">
                  <input
                    type="radio"
                    name="minRating"
                    checked={minRating === val}
                    onChange={() => setMinRating(val)}
                    className="accent-indigo-600 w-3.5 h-3.5"
                  />
                  {val === 0 ? 'Any Rating' : `${val}+ Stars`}
                </label>
              ))}
            </div>
          </div>

          {/* Premium & Verified Tick Toggles */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <label className="flex items-center gap-2.5 text-xs text-slate-700 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={primeOnly}
                onChange={(e) => setPrimeOnly(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-400 border-slate-300 accent-indigo-650"
              />
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" /> Prime Partners Only
              </span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-400 border-slate-300 accent-indigo-650"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Verified Listings Only
              </span>
            </label>
          </div>
        </div>

        {/* Right Listing Cards Grid Panel */}
        <div id="listings-grid-column" className="lg:col-span-9 space-y-4">
          
          {processedListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 shadow-sm">
              <Compass className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-700">No Listings Match Filters</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                No active directories meet your strict category and distance coordinates. Try widening your proximity slide or resetting the vertical index.
              </p>
              <button
                onClick={() => {
                  setMinRating(0);
                  setMaxDistance(9999);
                  setPrimeOnly(false);
                  setVerifiedOnly(false);
                  setSelectedCatFilter('');
                  setSelectedSubCatFilter('');
                  setTextSearch('');
                  onClearFilters();
                }}
                className="px-4 py-2 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-100 transition"
              >
                Clear All Search Restraints
              </button>
            </div>
          ) : (
            processedListings.map((business) => {
              // Get parent category info
              const businessCat = categories.find(c => c.id === business.categoryId);

              return (
                <div
                  key={business.id}
                  id={`search-item-card-${business.id}`}
                  className={`bg-white rounded-2xl border transition-all hover:shadow-md p-5 flex flex-col md:flex-row gap-5 relative overflow-hidden ${
                    business.tier === 'prime'
                      ? 'border-amber-200 bg-amber-50/15 ring-1 ring-amber-200/40 shadow-[0_2px_8px_-3px_rgba(245,158,11,0.1)]'
                      : 'border-slate-200'
                  }`}
                >
                  {/* Left Side: Thumbnail cover */}
                  <div 
                    onClick={() => onSelectBusiness(business.id)}
                    className="w-full md:w-44 h-40 md:h-36 shrink-0 rounded-xl overflow-hidden bg-slate-100 relative cursor-pointer group"
                  >
                    {business.images && business.images.length > 0 ? (
                      <img
                        src={business.images[0]}
                        alt={business.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        {getCategoryIcon(businessCat?.icon || '')}
                      </div>
                    )}

                    {/* Proximity Distance Overlay */}
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-semibold font-mono flex items-center gap-1 shadow-sm">
                      <MapPin className="w-2.5 h-2.5 text-rose-400" />
                      {business.distance} km
                    </div>
                  </div>

                  {/* Center Content Part */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Prime Badge */}
                      {business.tier === 'prime' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200 uppercase select-none">
                          <Award className="w-3 h-3 fill-amber-400 text-amber-600" /> Prime Partner
                        </span>
                      )}
                      
                      {/* Verified Badge */}
                      {business.isVerified && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase select-none">
                          <CheckCircle className="w-3 h-3 text-emerald-500 fill-emerald-50" /> Verified
                        </span>
                      )}

                      <span className="text-[10px] text-slate-400 font-mono">
                        {business.neighborhood}, {business.city}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectBusiness(business.id)}
                      className="text-lg font-bold text-slate-800 hover:text-indigo-600 transition cursor-pointer leading-tight flex items-center gap-1.5"
                    >
                      {business.name}
                      <ArrowUpRight className="w-4 h-4 text-slate-400" />
                    </h3>

                    {/* Rating row details */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-amber-55 text-amber-850 px-1.5 py-0.5 rounded text-xs font-black gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        {business.rating.toFixed(1)}
                      </div>
                      <span className="text-slate-400 text-xs">({business.reviewCount} customer ratings)</span>
                      
                      {/* Open Now status indicator */}
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-50 border border-amber-100 text-[10px] font-medium text-amber-700">
                        {business.hours}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 max-w-2xl">
                      {business.description}
                    </p>

                    {/* Services keywords */}
                    {business.services.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {business.services.slice(0, 4).map((srv, idx) => (
                          <span key={idx} className="bg-slate-100 font-medium text-slate-600 text-[10px] px-2 py-0.5 rounded-md">
                            {srv}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Action column, shows ranking specs or inquiry quote triggers */}
                  <div className="md:w-48 shrink-0 md:border-l border-slate-150/80 md:pl-5 flex flex-col justify-between gap-4 md:text-right">
                    
                    {/* Score Formula Detail Block */}
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 text-[10px] text-slate-500 space-y-1 font-mono">
                      <div className="flex items-center justify-between">
                        <span>Tier Modifier:</span>
                        <span className="font-extrabold text-slate-700">
                          {business.tier === 'prime' ? '+5000' : '+1000'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Quality (Rating):</span>
                        <span className="font-semibold text-slate-700">
                          +{(business.rating * 50).toFixed(0)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Dist Penalty:</span>
                        <span className="text-rose-600">
                          -{(business.distance * 15).toFixed(0)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t pt-1 leading-none">
                        <span className="font-bold">Score Metric:</span>
                        <span className="font-black text-indigo-600 bg-indigo-50 px-1 rounded">
                          {business.score}
                        </span>
                      </div>
                    </div>

                    {/* Lead Inquiry Button Trigger */}
                    <button
                      type="button"
                      id={`btn-trigger-inquiry-${business.id}`}
                      onClick={() => setInquiringBusiness({ id: business.id, name: business.name })}
                      className="w-full py-2 bg-indigo-600 hover:bg-slate-900 duration-150 text-white rounded-xl text-xs font-semibold shadow-xs hover:shadow-xs select-none cursor-pointer"
                    >
                      Instant Inquiry / Quote
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Leads Generation Pop-up lead modal form (Inquiry Modal) */}
      {inquiringBusiness && (
        <div id="inquiry-lead-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 shadow-2xl relative space-y-4">
            
            <div className="space-y-1.5 border-b pb-3">
              <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider font-mono">Lead Routing Action Flow</span>
              <h2 className="text-base font-bold text-slate-800">
                Inquire details for <span className="text-indigo-600">{inquiringBusiness.name}</span>
              </h2>
              <p className="text-slate-400 text-xs">
                Your inquiry will route directly to the vendor's prime lead sheet.
              </p>
            </div>

            {leadSuccessMsg ? (
              <div id="lead-success-feedback" className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold border border-emerald-100 select-none animate-bounce">
                  ✓
                </div>
                <p className="text-xs font-bold text-slate-700">{leadSuccessMsg}</p>
                <p className="text-[11px] text-slate-400">Alert piped live into vendor message dashboard.</p>
              </div>
            ) : (
              <form id="lead-form-pop" onSubmit={handleLeadSubmit} className="space-y-3">
                <div>
                  <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block mb-1">Your Full Name*</label>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block mb-1">Mobile Contact*</label>
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block mb-1">Email ID</label>
                    <input
                      type="email"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block mb-1">Message Detail*</label>
                  <textarea
                    rows={2}
                    required
                    value={leadMsg}
                    onChange={(e) => setLeadMsg(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                {/* Simulated notifications info */}
                <div className="p-2.5 bg-slate-50 border border-slate-150 rounded-lg text-[10px] text-slate-500 flex gap-2">
                  <Info className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Submitting triggers lead notifications via simulated webhooks, bypassing default browser limits.</span>
                </div>

                {/* Modal Buttons */}
                <div className="flex gap-2 pt-2 justify-end text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setInquiringBusiness(null)}
                    className="px-4 py-2 border border-slate-200 rounded-xl text-slate-500 hover:text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id="btn-confirm-lead"
                    className="px-5 py-2 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    Send Instant Lead
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
