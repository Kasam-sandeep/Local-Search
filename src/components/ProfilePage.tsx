/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BusinessListing, Review, Category } from '../types.ts';
import { Star, MapPin, Globe, Mail, Phone, Clock, FileText, ChevronRight, Award, ShieldCheck, Heart, Share2, ClipboardList, Camera, AlertCircle, Sparkles, Calendar, MessageSquare, Plus, CheckCircle, RefreshCw } from 'lucide-react';

interface ProfilePageProps {
  business: BusinessListing;
  reviews: Review[];
  categories: Category[];
  onAddReview: (listingId: string, name: string, email: string, rating: number, comment: string) => void;
  onBack: () => void;
  onOpenInquiry: (listingId: string, name: string) => void;
  accessToken?: string | null;
  firebaseUser?: any;
  onGoogleSignIn?: () => void;
}

export default function ProfilePage({
  business,
  reviews,
  categories,
  onAddReview,
  onBack,
  onOpenInquiry,
  accessToken = null,
  firebaseUser = null,
  onGoogleSignIn
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'photos' | 'reviews' | 'contact'>('overview');

  // Workspace integration states
  const [aptDate, setAptDate] = useState('');
  const [aptTime, setAptTime] = useState('');
  const [aptNote, setAptNote] = useState('B2B Consultation Request');
  const [calendarBookingLoading, setCalendarBookingLoading] = useState(false);
  const [calendarBookingSuccess, setCalendarBookingSuccess] = useState(false);

  const [chatSpaces, setChatSpaces] = useState<{name: string, displayName: string}[]>([]);
  const [selectedSpace, setSelectedSpace] = useState('');
  const [chatPostingLoading, setChatPostingLoading] = useState(false);
  const [chatPostingSuccess, setChatPostingSuccess] = useState(false);

  // Fetch spaces dynamically when accessToken is present and valid
  useEffect(() => {
    if (accessToken) {
      fetch('https://chat.googleapis.com/v1/spaces', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.spaces) {
          setChatSpaces(data.spaces);
        } else {
          console.log('No chat spaces returned.');
        }
      })
      .catch(err => console.error('Error listing spaces:', err));
    } else {
      setChatSpaces([]);
    }
  }, [accessToken]);

  const handleCalendarBook = async () => {
    if (!aptDate || !aptTime) {
      alert('Kindly select date and time first.');
      return;
    }
    const confirmChoice = window.confirm(`LocalSearch Google Calendar Appointment Confirmation:\n\nDo you want to book this consultation on your Google Calendar for ${aptDate} at ${aptTime}?`);
    if (!confirmChoice) return;

    try {
      setCalendarBookingLoading(true);
      // Construct date string
      const startIso = `${aptDate}T${aptTime}:00`;
      // Duration default: 1 hour later
      const timeParts = aptTime.split(':');
      let hourNum = parseInt(timeParts[0]);
      let minNum = parseInt(timeParts[1]);
      hourNum = (hourNum + 1) % 24;
      const endHourStr = String(hourNum).padStart(2, '0');
      const endIso = `${aptDate}T${endHourStr}:${String(minNum).padStart(2, '0')}:00`;

      const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          summary: `Appointment with ${business.name}`,
          description: `Business details:\nPhone: ${business.phone}\nAddress: ${business.address}\nNote: ${aptNote}\nCreated via B2B Directory Sandbox India`,
          start: {
            dateTime: startIso,
            timeZone: 'Asia/Kolkata'
          },
          end: {
            dateTime: endIso,
            timeZone: 'Asia/Kolkata'
          }
        })
      });

      if (!response.ok) {
        throw new Error('API reported status: ' + response.statusText);
      }

      setCalendarBookingSuccess(true);
      setTimeout(() => setCalendarBookingSuccess(false), 5000);
    } catch (err: any) {
      console.error(err);
      alert('Could not synchronize event with Google Calendar. Details: ' + err.message);
    } finally {
      setCalendarBookingLoading(false);
    }
  };

  const handleChatPost = async () => {
    if (!selectedSpace) {
      alert('Please select a Workspace Chat Space from the dropdown first.');
      return;
    }
    const confirmChoice = window.confirm(`LocalSearch Google Chat broadcast Confirmation:\n\nDo you want to broadcast business metadata for "${business.name}" to the select Google Chat Space?`);
    if (!confirmChoice) return;

    try {
      setChatPostingLoading(true);
      const categoryName = categories.find(c => c.id === business.categoryId)?.name || 'General Business';
      
      const messageText = `*🔔 New Verified Business Card Shared on B2B LocalSearch India!* \n\n*Business name:* **${business.name}** \n*Category:* ${categoryName} \n*Address:* ${business.address} \n*Phone Connection:* ${business.phone} \n*Rating:* ⭐ ${business.rating.toFixed(1)} \n*Website:* ${business.website || 'N/A'}\n\n_Connected with Firebase Live Backend_`;

      const response = await fetch(`https://chat.googleapis.com/v1/${selectedSpace}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8'
        },
        body: JSON.stringify({
          text: messageText
        })
      });

      if (!response.ok) {
        throw new Error('Chat API returned: ' + response.statusText);
      }

      setChatPostingSuccess(true);
      setTimeout(() => setChatPostingSuccess(false), 5000);
    } catch (err: any) {
      console.error(err);
      alert('Could not post coordinates to Google Chat. Details: ' + err.message);
    } finally {
      setChatPostingLoading(false);
    }
  };

  // Review state
  const [revName, setRevName] = useState('');
  const [revEmail, setRevEmail] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [reviewPostedSuccess, setReviewPostedSuccess] = useState(false);

  // Business specific reviews (only show approved ones in client search)
  const approvedReviews = reviews.filter(rev => rev.listingId === business.id && rev.isApproved);
  const pendingReviewsNum = reviews.filter(rev => rev.listingId === business.id && !rev.isApproved).length;

  const categoryName = categories.find(c => c.id === business.categoryId)?.name || 'General Business';

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName || !revEmail || !revComment) {
      alert('Please fill out all review inputs.');
      return;
    }
    onAddReview(business.id, revName, revEmail, revRating, revComment);
    setReviewPostedSuccess(true);
    setTimeout(() => {
      setReviewPostedSuccess(false);
      setRevName('');
      setRevEmail('');
      setRevRating(5);
      setRevComment('');
    }, 3500);
  };

  return (
    <div id="business-profile-page" className="space-y-6">
      
      {/* Back Button */}
      <button
        type="button"
        id="btn-back-to-results"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 font-semibold text-xs hover:bg-slate-50 transition cursor-pointer"
      >
        &larr; Back to Listings Directory
      </button>

      {/* Main Header Presentation Card */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm relative">
        <div className="h-44 bg-linear-to-r from-slate-900 to-indigo-950 flex items-end p-6 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.15),transparent)] pointer-events-none"></div>
          
          <div className="relative text-white z-10 flex flex-col sm:flex-row sm:items-end justify-between w-full gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] bg-white/20 px-2.5 py-0.5 rounded-md text-white font-mono uppercase tracking-wider">
                  {categoryName}
                </span>

                {business.tier === 'prime' && (
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase">
                    <Award className="w-3 h-3 fill-amber-600 text-amber-850" /> Prime Partner
                  </span>
                )}

                {business.isVerified && (
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500 text-white uppercase">
                    <ShieldCheck className="w-3 h-3 fill-emerald-600" /> Verified Seller
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{business.name}</h1>
              
              <p className="text-slate-300 text-xs flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                {business.address}, {business.neighborhood}, {business.city}
              </p>
            </div>

            {/* Quick action button alignment */}
            <div className="shrink-0 flex items-center gap-2">
              <button
                type="button"
                id="btn-profile-quote-trigger"
                onClick={() => onOpenInquiry(business.id, business.name)}
                className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/10 hover:bg-slate-900 duration-155 transition cursor-pointer select-none"
              >
                Send Inquiry / Get Pricing
              </button>
            </div>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className="flex bg-slate-50 border-t border-slate-200 overflow-x-auto select-none no-scrollbar">
          {[
            { id: 'overview', label: 'Overview & FAQs', icon: FileText },
            { id: 'services', label: 'Offered Services', icon: ClipboardList },
            { id: 'photos', label: 'Photos Gallery', icon: Camera },
            { id: 'reviews', label: 'User Reviews', icon: Star },
            { id: 'contact', label: 'Contact Details', icon: Phone }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`btn-profile-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3.5 text-xs font-bold border-b-2 flex items-center gap-2 shrink-0 transition-all ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600 bg-white'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
                {tab.id === 'reviews' && (
                  <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded-full font-mono font-bold ml-1">
                    {approvedReviews.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured Tab Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main tabs view port */}
        <div id="profile-tab-viewport" className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 space-y-6 shadow-sm">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div id="tab-content-overview" className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">About Business</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{business.description}</p>
              </div>

              {/* Specifications FAQs section */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Frequently Asked Questions</h3>
                {business.faqs && business.faqs.length > 0 ? (
                  <div className="space-y-3">
                    {business.faqs.map((faq, idx) => (
                      <div key={idx} className="bg-slate-50/70 p-4 rounded-xl border border-slate-150 space-y-1">
                        <h4 className="text-xs font-bold text-slate-800 flex items-start gap-1">
                          <span className="bg-indigo-100 text-indigo-700 w-4 h-4 rounded-full flex items-center justify-center text-[9px] shrink-0 font-black">Q</span>
                          {faq.question}
                        </h4>
                        <p className="text-xs text-slate-600 pl-5 leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic">No FAQs configured yet by the vendor.</p>
                )}
              </div>

              {/* Working Hours Details */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Operational Hours</h3>
                <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-slate-150 rounded-xl max-w-sm">
                  <Clock className="w-5 h-5 text-indigo-500 shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-700">Days Active: Monday - Saturday</p>
                    <p className="text-slate-500 mt-0.5">{business.hours} (Standard Business Hours)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Offered list */}
          {activeTab === 'services' && (
            <div id="tab-content-services" className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Available Specialties & Catalogue</h3>
              <p className="text-slate-500 text-xs">Standard verified services provided at location:</p>
              {business.services && business.services.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {business.services.map((srv, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-indigo-50/40 border border-indigo-100 rounded-xl leading-none">
                      <span className="w-4 h-4 bg-indigo-200 text-indigo-700 rounded-full flex items-center justify-center text-[10px] font-black shrink-0">✓</span>
                      <span className="text-slate-700 text-sm font-medium">{srv}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-xs italic">No service checklist cataloged.</p>
              )}
            </div>
          )}

          {/* Photo library list */}
          {activeTab === 'photos' && (
            <div id="tab-content-photos" className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Listing Presentation Media</h3>
              {business.images && business.images.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {business.images.map((img, idx) => (
                    <div key={idx} className="h-48 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                      <img
                        src={img}
                        alt={`${business.name} catalog gallery #${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 duration-200"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 rounded-2xl p-12 border border-slate-150 text-center text-slate-400 space-y-2">
                  <Camera className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="text-xs">No media files registered by vendor yet.</p>
                </div>
              )}
            </div>
          )}

          {/* Tab Content Reviews & feedback form */}
          {activeTab === 'reviews' && (
            <div id="tab-content-reviews" className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Ratings & Reviews ({approvedReviews.length})</h3>

                {approvedReviews.length === 0 ? (
                  <p className="text-slate-400 text-xs italic">There are no approved reviews for this business yet. Be the first to tell others about your customer satisfaction!</p>
                ) : (
                  <div className="space-y-4">
                    {approvedReviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-slate-700">{rev.userName}</p>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {new Date(rev.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-xs font-black gap-0.5">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            {rev.rating}
                          </div>
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Review Input Section */}
              <div id="add-review-block" className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Share Customer Experience
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    To keep the index clean, new comments go into the Admin Moderation queue.
                  </p>
                </div>

                {/* Info block for pending comments */}
                {pendingReviewsNum > 0 && (
                  <div className="p-3 bg-amber-50 border border-amber-250 rounded-xl text-yellow-800 text-[11px] flex gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.2" />
                    <span>You have {pendingReviewsNum} pending reviews currently awaiting Moderator Approval. A true sandbox presentation!</span>
                  </div>
                )}

                {reviewPostedSuccess ? (
                  <div id="review-submission-feedback" className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-250 text-center text-xs font-bold space-y-1">
                    <p>✓ Feedback submitted successfully!</p>
                    <p className="text-[10px] font-medium text-emerald-650 font-mono">Route: pending approval state (queued for Central admin queue)</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-3 font-sans">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-500 font-bold text-[10px] uppercase block mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={revName}
                          onChange={(e) => setRevName(e.target.value)}
                          placeholder="Gregory Peck"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-slate-500 font-bold text-[10px] uppercase block mb-1">Email ID</label>
                        <input
                          type="email"
                          required
                          value={revEmail}
                          onChange={(e) => setRevEmail(e.target.value)}
                          placeholder="greg@peck.net"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-500 font-bold text-[10px] uppercase block mb-1">Rating Value</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            type="button"
                            key={val}
                            onClick={() => setRevRating(val)}
                            className="p-1 focus:outline-none cursor-pointer"
                          >
                            <Star className={`w-6 h-6 ${val <= revRating ? 'text-amber-400 fill-amber-400 font-bold' : 'text-slate-350'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-500 font-bold text-[10px] uppercase block mb-1">Comment</label>
                      <textarea
                        rows={3}
                        required
                        value={revComment}
                        onChange={(e) => setRevComment(e.target.value)}
                        placeholder="Write detailed clinical experience, product price rates, and overall service timeline..."
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:border-indigo-400 focus:outline-none text-slate-800"
                      />
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        id="btn-confirm-review"
                        className="px-5 py-2 bg-indigo-600 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold shadow-xs select-none transition cursor-pointer"
                      >
                        Submit for Moderation
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Contact Details page layout */}
          {activeTab === 'contact' && (
            <div id="tab-content-contact" className="space-y-6">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Listing Contacts Summary</h3>

              <div className="space-y-3.5 max-w-md">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-150">
                  <Phone className="w-5 h-5 text-indigo-500 shrink-0" />
                  <div className="text-xs">
                    <p className="text-slate-400 font-semibold mb-0.5">Telephone Number</p>
                    <a href={`tel:${business.phone}`} className="font-mono text-indigo-600 font-bold hover:underline">
                      {business.phone}
                    </a>
                  </div>
                </div>

                {business.email && (
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-150">
                    <Mail className="w-5 h-5 text-indigo-500 shrink-0" />
                    <div className="text-xs">
                      <p className="text-slate-400 font-semibold mb-0.5">Email Address</p>
                      <a href={`mailto:${business.email}`} className="font-mono text-slate-700 font-bold hover:underline">
                        {business.email}
                      </a>
                    </div>
                  </div>
                )}

                {business.website && (
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-150">
                    <Globe className="w-5 h-5 text-indigo-500 shrink-0" />
                    <div className="text-xs">
                      <p className="text-slate-400 font-semibold mb-0.5">Corporate Website</p>
                      <a href={business.website} target="_blank" rel="noreferrer" className="font-mono text-indigo-600 font-bold hover:underline break-all">
                        {business.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Info Details Box */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-6 shadow-sm">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-indigo-600 tracking-wider font-mono uppercase">Vetting Summary</h3>
              <div className="bg-slate-50 p-4 border border-slate-150 rounded-2xl space-y-3.5">
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Tier Tier Rank:</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    business.tier === 'prime' 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-slate-100 text-slate-650'
                  }`}>
                    {business.tier === 'prime' ? 'Prime Premium' : 'Free Standard'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Security Check:</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    business.isVerified 
                      ? 'bg-emerald-50 text-emerald-800' 
                      : 'bg-yellow-50 text-yellow-800'
                  }`}>
                    {business.isVerified ? 'Fully Verified' : 'Standard Pending Verified'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">Quality Score:</span>
                  <div className="flex items-center bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded text-xs font-bold gap-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    {business.rating.toFixed(1)}
                  </div>
                </div>

                <div className="border-t pt-3 flex gap-2 justify-center">
                  <button
                    onClick={() => onOpenInquiry(business.id, business.name)}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 duration-150 text-white rounded-xl text-xs font-semibold"
                  >
                    Contact Business
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Google Workspace integrations column block */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-5 shadow-sm">
            <h3 className="text-xs font-bold text-indigo-600 tracking-wider font-mono uppercase flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-indigo-500" /> Google Workspace Actions
            </h3>

            {accessToken ? (
              <div className="space-y-5 text-xs">
                
                {/* 1. Calendar scheduling module */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-2xl space-y-2.5">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 uppercase">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                    Appointment Scheduler
                  </div>
                  
                  <div className="space-y-1.5 align-middle">
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider block mb-0.5">Choose Date</label>
                      <input 
                        type="date"
                        required
                        value={aptDate}
                        onChange={e => setAptDate(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-0 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider block mb-0.5">Select Time</label>
                      <input 
                        type="time"
                        required
                        value={aptTime}
                        onChange={e => setAptTime(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-0 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider block mb-0.5">Brief Notes</label>
                      <input 
                        type="text"
                        value={aptNote}
                        onChange={e => setAptNote(e.target.value)}
                        placeholder="e.g., initial price catalog inquiries"
                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:ring-0 focus:outline-none"
                      />
                    </div>
                  </div>

                  {calendarBookingSuccess ? (
                    <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 font-bold text-center text-[10px] animate-fade-in flex items-center justify-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Booked on Google Calendar!
                    </div>
                  ) : (
                    <button
                      onClick={handleCalendarBook}
                      disabled={calendarBookingLoading}
                      className="w-full py-1.5 bg-indigo-600 hover:bg-slate-900 disabled:bg-slate-300 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {calendarBookingLoading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Scheduling...
                        </>
                      ) : 'Schedule Google Calendar'}
                    </button>
                  )}
                </div>

                {/* 2. Google Chat Poster module */}
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-2xl space-y-2.5">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 uppercase">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                    Share card to Google Chat
                  </div>

                  {chatSpaces.length > 0 ? (
                    <div className="space-y-2">
                      <div>
                        <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider block mb-0.5">Selected Chat Space</label>
                        <select
                          value={selectedSpace}
                          onChange={e => setSelectedSpace(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs focus:outline-none text-slate-705"
                        >
                          <option value="">-- Choose Space --</option>
                          {chatSpaces.map(sp => (
                            <option key={sp.name} value={sp.name}>
                              {sp.displayName || sp.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {chatPostingSuccess ? (
                        <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 font-bold text-center text-[10px] animate-fade-in flex items-center justify-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" /> Shared to Space successfully!
                        </div>
                      ) : (
                        <button
                          onClick={handleChatPost}
                          disabled={chatPostingLoading}
                          className="w-full py-1.5 bg-indigo-600 hover:bg-slate-900 disabled:bg-slate-300 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {chatPostingLoading ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Sharing...
                            </>
                          ) : 'Post to Channel'}
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-400 italic">No Chat Spaces found on this account. Connect with Spaces first.</p>
                  )}
                </div>

              </div>
            ) : (
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center space-y-2">
                <AlertCircle className="w-5 h-5 text-indigo-500 mx-auto" />
                <p className="text-[11px] text-slate-600 leading-normal font-sans">
                  Google Workspace integration locked. Authenticate in the main top-bar to schedule Calendar appointments and broadcast business cards to Chat Spaces live!
                </p>
                <button
                  type="button"
                  onClick={onGoogleSignIn}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-lg text-[10px] transition cursor-pointer"
                >
                  Connect Calendar &amp; Chat
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
