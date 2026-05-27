/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BusinessListing, Review, Transaction, SubscriptionPlan } from '../types.ts';
import { Users, LayoutGrid, IndianRupee, Hourglass, Check, Trash2, Award, ShieldCheck, Mail, ShieldAlert, RefreshCw, Star, Coins, Radio } from 'lucide-react';

interface AdminDashboardProps {
  listings: BusinessListing[];
  reviews: Review[];
  transactions: Transaction[];
  plans: SubscriptionPlan[];
  onApproveListing: (id: string) => void;
  onRejectListing: (id: string) => void;
  onApproveReview: (id: string) => void;
  onRejectReview: (id: string) => void;
  onDowngradeListing: (id: string) => void;
  onUpdatePlanPrice: (id: string, newPrice: number) => void;
}

export default function AdminDashboard({
  listings,
  reviews,
  transactions,
  plans,
  onApproveListing,
  onRejectListing,
  onApproveReview,
  onRejectReview,
  onDowngradeListing,
  onUpdatePlanPrice
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'moderation' | 'monetization'>('overview');
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);

  // Statistics calculation helpers
  const activeCount = listings.filter(l => l.isApproved).length;
  const pendingCount = listings.filter(l => !l.isApproved).length;
  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  const pendingReviewsCount = reviews.filter(r => !r.isApproved).length;

  // Queues extracts
  const pendingListingsList = listings.filter(l => !l.isApproved);
  const pendingReviewsList = reviews.filter(r => !r.isApproved);
  const primeListings = listings.filter(l => l.tier === 'prime');

  const handleStartEditPrice = (plan: SubscriptionPlan) => {
    setEditingPlanId(plan.id);
    setTempPrice(plan.price);
  };

  const handleSavePrice = (id: string) => {
    onUpdatePlanPrice(id, tempPrice);
    setEditingPlanId(null);
  };

  return (
    <div id="admin-dashboard-panel" className="space-y-6">
      
      {/* Platform Owner Header Indicators */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md relative overflow-hidden select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent)] pointer-events-none"></div>
        <div className="flex items-center gap-3 relative z-10">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Super Admin System Command Ledger</h1>
            <p className="text-slate-400 text-xs mt-0.5">Real-time directory ledger control room & content moderations.</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-800 p-1 rounded-xl text-xs gap-1 relative z-10 font-sans font-semibold">
          <button
            id="admin-tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'overview' ? 'bg-indigo-650 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overview & Downgrades
          </button>
          <button
            id="admin-tab-moderation"
            onClick={() => setActiveTab('moderation')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'moderation' ? 'bg-indigo-650 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Approval Queues 
            {(pendingCount + pendingReviewsCount) > 0 && (
              <span className="w-2 h-2 bg-red-400 rounded-full"></span>
            )}
          </button>
          <button
            id="admin-tab-monetization"
            onClick={() => setActiveTab('monetization')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'monetization' ? 'bg-indigo-650 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Ledger & Plans
          </button>
        </div>
      </div>

      {/* Overview Block Tabs */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-5 border border-slate-200 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Approved Listings</span>
                <p className="text-xl font-bold text-slate-800 font-mono">{activeCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 border border-slate-200 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <Hourglass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Approval Pending</span>
                <p className="text-xl font-bold text-slate-800 font-mono">{pendingCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 border border-slate-200 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Sandbox Revenue</span>
                <p className="text-xl font-bold text-slate-800 font-mono">₹{totalRevenue}</p>
              </div>
            </div>

            <div className="bg-white p-5 border border-slate-200 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Unverified Reviews</span>
                <p className="text-xl font-bold text-slate-800 font-mono">{pendingReviewsCount}</p>
              </div>
            </div>
          </div>

          {/* SIMULATION CONTROLLERS: FORCE DOWNGRADE ACTIVE PLANS */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-1.5">
                <Award className="w-5 h-5 text-amber-500 fill-amber-300" /> Live Prime Plan Expiration Simulator
              </h3>
              <p className="text-xs text-slate-400">
                To test the billing fallback algorithm requested in specifications, manually force-terminate any Prime subscription. This will downgrade listing priority and immediately recalculate dynamic search coordinates scores.
              </p>
            </div>

            {primeListings.length === 0 ? (
              <p className="text-slate-400 text-xs italic">No active Prime accounts currently in directory sandbox. Upgrade business vendor account tier to display controls.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 select-none">
                {primeListings.map((p) => (
                  <div key={p.id} className="p-4 border border-amber-200 bg-amber-50/15 rounded-2xl flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-xs text-slate-850 line-clamp-1">{p.name}</h4>
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                      </div>
                      <p className="text-[10px] font-mono text-slate-500">{p.neighborhood}</p>
                    </div>

                    <button
                      type="button"
                      id={`btn-terminate-${p.id}`}
                      onClick={() => {
                        onDowngradeListing(p.id);
                        alert(`Sandbox Action: Expired membership forced for "${p.name}". It is now relegated to a Free Standard account. Verify ranking shifts instantly!`);
                      }}
                      className="w-full py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-150 duration-150 text-[10px] font-bold rounded-xl cursor-pointer"
                    >
                      ☠ Force Downgrade / Terminate Plan
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Moderation Queues */}
      {activeTab === 'moderation' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* LISTINGS MODERATION QUEUE */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <div className="border-b pb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] py-0.5 px-2 bg-indigo-50 border border-indigo-150 text-indigo-700 font-bold uppercase rounded-md font-mono">Stage 1: Candidates</span>
                <h3 className="font-bold text-sm text-slate-850 mt-1">Listing Approval Queue ({pendingListingsList.length})</h3>
              </div>
            </div>

            {pendingListingsList.length === 0 ? (
              <div className="text-center py-12 text-slate-405 italic text-xs">
                No new business listing approvals pending. Register a business on the Business tab to append records!
              </div>
            ) : (
              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
                {pendingListingsList.map((list) => (
                  <div key={list.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-850">{list.name}</h4>
                      <p className="text-[10px] text-slate-500 leading-tight italic line-clamp-2">&ldquo;{list.description}&rdquo;</p>
                      <p className="text-[10px] font-mono text-slate-400 pt-0.5">Neighborhood: {list.neighborhood} &bull; Contacts: {list.phone}</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        id={`btn-approve-list-${list.id}`}
                        onClick={() => {
                          onApproveListing(list.id);
                          alert(`Approved listing "${list.name}"! Available live on public directory.`);
                        }}
                        className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold transition cursor-pointer"
                      >
                        Approve listing
                      </button>
                      <button
                        type="button"
                        id={`btn-reject-list-${list.id}`}
                        onClick={() => {
                          onRejectListing(list.id);
                          alert(`Rejected candidate "${list.name}". Metadata dropped safely.`);
                        }}
                        className="px-3.5 py-1.5 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* REVIEWS QUEUE */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <div className="border-b pb-3">
              <span className="text-[10px] py-0.5 px-2 bg-indigo-50 border border-indigo-150 text-indigo-700 font-bold uppercase rounded-md font-mono">Stage 2: Feedback</span>
              <h3 className="font-bold text-sm text-slate-850 mt-1">Review Moderation Queue ({pendingReviewsList.length})</h3>
            </div>

            {pendingReviewsList.length === 0 ? (
              <div className="text-center py-12 text-slate-405 italic text-xs">
                No user review comments pending validation. Write an experience on a profile page to populate queue!
              </div>
            ) : (
              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
                {pendingReviewsList.map((rev) => {
                  const targetList = listings.find(l => l.id === rev.listingId)?.name || 'Unknown Business';
                  return (
                    <div key={rev.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-slate-750">{rev.userName} &bull; target: {targetList}</span>
                          <span className="flex bg-amber-50 text-amber-700 font-extrabold px-1 rounded gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-amber-400 mt-0.5 text-amber-500" /> {rev.rating}
                          </span>
                        </div>
                        <p className="text-[10.5px] p-2 bg-white rounded border border-slate-150 italic text-slate-600 line-clamp-3">&ldquo;{rev.comment}&rdquo;</p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          id={`btn-approve-rev-${rev.id}`}
                          onClick={() => {
                            onApproveReview(rev.id);
                            alert(`Feedback approved! Score coordinates recalculated on search engine.`);
                          }}
                          className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold transition cursor-pointer"
                        >
                          Approve Review
                        </button>
                        <button
                          type="button"
                          id={`btn-reject-rev-${rev.id}`}
                          onClick={() => {
                            onRejectReview(rev.id);
                            alert('Spam comment rejected and cleared.');
                          }}
                          className="px-3.5 py-1.5 bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition rounded-lg text-[10px] font-bold cursor-pointer"
                        >
                          Clear Spam
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Monetization Ledger tab */}
      {activeTab === 'monetization' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* PRICING PLANS ADMINISTRATOR ENGINE */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="font-bold text-sm text-slate-850">Subscription Engine Pricing</h3>
              <p className="text-xs text-slate-400">Modify sandbox registration price modifiers.</p>
            </div>

            <div className="space-y-4 pt-2">
              {plans.map((p) => (
                <div key={p.id} className="p-4 bg-slate-50 border border-slate-205 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">{p.name}</h4>
                      <p className="text-[10px] text-slate-500 uppercase font-bold font-mono py-0.5">{p.cycle} Cycle</p>
                    </div>
                    {editingPlanId === p.id ? (
                      <div className="flex items-center gap-1">
                        <span className="font-mono text-slate-500">₹</span>
                        <input
                          type="number"
                          value={tempPrice}
                          onChange={(e) => setTempPrice(Number(e.target.value))}
                          className="w-16 border rounded p-1 text-xs font-mono"
                        />
                      </div>
                    ) : (
                      <span className="text-sm font-black text-indigo-600 font-mono">₹{p.price}</span>
                    )}
                  </div>

                  <div className="flex justify-end select-none">
                    {editingPlanId === p.id ? (
                      <button
                        type="button"
                        onClick={() => handleSavePrice(p.id)}
                        className="px-3 py-1 bg-indigo-650 text-white rounded text-[10px] font-bold"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStartEditPrice(p)}
                        className="px-3 py-1 border border-slate-300 text-slate-600 text-[10px] font-semibold hover:border-slate-800 rounded bg-white cursor-pointer"
                      >
                        Edit Price Structure
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SANDBOX TRANSACTION LISTS LEDGER */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="font-bold text-sm text-slate-850 flex items-center gap-1">
                <Coins className="w-5 h-5 text-indigo-500" /> B2B Monetization Transaction Ledger
              </h3>
              <p className="text-xs text-slate-400">Detailed line items generated from vendor subscription purchases.</p>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-xs font-sans">
                <thead className="bg-slate-50 text-slate-550 border-b font-bold text-[10px] uppercase text-left">
                  <tr>
                    <th className="p-3">Reference Tx</th>
                    <th className="p-3">Company Name</th>
                    <th className="p-3">Plan Class</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Transaction Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y font-medium text-slate-650">
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-slate-400 italic">No business purchases completed yet.</td>
                    </tr>
                  ) : (
                    transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-mono text-slate-400">#{tx.id.substring(0, 8)}</td>
                        <td className="p-3 text-slate-800 font-bold">{tx.businessName}</td>
                        <td className="p-3">{tx.planName}</td>
                        <td className="p-3 font-mono text-emerald-600 font-bold">₹{tx.amount}</td>
                        <td className="p-3 text-[11px] text-slate-400">{new Date(tx.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
