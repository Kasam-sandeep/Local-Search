/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SQL_SCHEMA, NOSQL_SCHEMA } from '../types.ts';
import { Database, Cpu, Network, Layers, Copy, Check, Info, Server, Users, Award, ShieldCheck, Star } from 'lucide-react';

export default function SpecHub() {
  const [copiedSql, setCopiedSql] = useState(false);
  const [copiedNoSql, setCopiedNoSql] = useState(false);
  const [activeTab, setActiveTab] = useState<'architecture' | 'schema' | 'ranking'>('architecture');

  const handleCopySql = () => {
    navigator.clipboard.writeText(SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const handleCopyNoSql = () => {
    navigator.clipboard.writeText(NOSQL_SCHEMA);
    setCopiedNoSql(true);
    setTimeout(() => setCopiedNoSql(false), 2000);
  };

  return (
    <div id="spec-hub-container" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 lg:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
            <Cpu className="w-3.5 h-3.5" /> Technical Specification
          </span>
          <h2 className="text-2xl font-bold text-slate-800 font-sans tracking-tight">System Architecture & Schema Specifications</h2>
          <p className="text-slate-500 text-sm mt-1">
            Standard documentation detailing catalog mapping, monetization pipelines, and search ranking models.
          </p>
        </div>
        
        {/* Tab Controls */}
        <div className="flex bg-slate-200/60 p-1 rounded-xl mt-4 md:mt-0 gap-1 select-none">
          <button
            id="btn-tab-arch"
            onClick={() => setActiveTab('architecture')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'architecture'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 inline mr-1.5" /> Architecture & Flow
          </button>
          <button
            id="btn-tab-schema"
            onClick={() => setActiveTab('schema')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'schema'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="w-3.5 h-3.5 inline mr-1.5" /> DB Schemas
          </button>
          <button
            id="btn-tab-ranking"
            onClick={() => setActiveTab('ranking')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'ranking'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Network className="w-3.5 h-3.5 inline mr-1.5" /> Ranking Logic
          </button>
        </div>
      </div>

      {/* Architecture Tab */}
      {activeTab === 'architecture' && (
        <div id="spec-arch-section" className="space-y-8 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* System Hierarchy Block */}
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-1.5 border-b border-slate-150 pb-2 mb-3">
                <Layers className="w-4 h-4 text-indigo-500" /> Structure Hierarchy
              </h3>
              <div className="relative pl-4 space-y-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
                <div className="relative">
                  <div className="absolute -left-4 w-2.5 h-2.5 bg-indigo-500 rounded-full border border-white mt-1"></div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Level 1: Dynamic Hub Layout</h4>
                  <p className="text-slate-500 text-xs py-0.5">Central location routing & global query matching.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 w-2.5 h-2.5 bg-indigo-500 rounded-full border border-white mt-1"></div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Level 2: Core Vertical Categories</h4>
                  <p className="text-slate-500 text-xs py-0.5">Electronics, Healthcare, Legal services indices.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 w-2.5 h-2.5 bg-indigo-300 rounded-full border border-white mt-1"></div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Level 3: Filtered Subcategories</h4>
                  <p className="text-slate-500 text-xs py-0.5">Funnels user search scope (e.g. Healthcare → Dentists).</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white mt-1"></div>
                  <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Level 4: Business Profiles</h4>
                  <p className="text-slate-500 text-xs py-0.5">Tabbed details, verified labels, lead action trigger prompts.</p>
                </div>
              </div>
            </div>

            {/* Interaction State Machine */}
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-1.5 border-b border-slate-150 pb-2 mb-3">
                <Users className="w-4 h-4 text-sky-500" /> User Roles & Security
              </h3>
              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex gap-2">
                  <span className="font-extrabold text-slate-800">1. End User (Searcher):</span> Runs relative geo searches, fires pop-up leads, and logs reviews (held in admin review moderation queue).
                </li>
                <li className="flex gap-2">
                  <span className="font-extrabold text-slate-800">2. Vendor (Business Owner):</span> Updates profiles, details service checklists, FAQs, and purchases recurring status tiers.
                </li>
                <li className="flex gap-2">
                  <span className="font-extrabold text-slate-800">3. Super Admin (Platform Owner):</span> Maintains a central revenue ledger, approves new candidate listings, blocks spam, and terminates expired plans.
                </li>
              </ul>
            </div>

            {/* Inquiries Flow */}
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-1.5 border-b border-slate-150 pb-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Subscription Logic
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="p-2.5 bg-emerald-50/70 border border-emerald-100 rounded-lg">
                  <p className="font-bold text-emerald-800 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> Prime Status Perks
                  </p>
                  <p className="text-[11px] text-emerald-750 mt-1">
                    Priority placement index weight bump + Instant text Lead Alert routing + Verified Badges.
                  </p>
                </div>
                <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                  <p className="font-bold text-slate-700">Free Tier Standard</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Limited ranking sequence index placement, basic display fields, default map marker.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Flow Diagram Representation */}
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Platform Lead Funnel & Data Cycle</h4>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center text-xs">
              <div className="p-3 bg-slate-100 rounded-lg border border-slate-200 flex flex-col justify-center">
                <span className="font-bold text-slate-700">End-User Searches</span>
                <span className="text-[10px] text-slate-400 mt-1">Near Me GPS / Query Filter</span>
              </div>
              <div className="flex items-center justify-center text-slate-400">➔</div>
              <div className="p-3 bg-indigo-50 border border-indigo-150 text-indigo-700 rounded-lg flex flex-col justify-center">
                <span className="font-bold">Lead Inquiry Triggered</span>
                <span className="text-[10px] mt-1">Form submitted on listing Profile</span>
              </div>
              <div className="flex items-center justify-center text-slate-400">➔</div>
              <div className="p-3 bg-emerald-50 border border-emerald-150 text-emerald-800 rounded-lg flex flex-col justify-center">
                <span className="font-bold">Real-time Lead Notification</span>
                <span className="text-[10px] mt-1">Prime gets full details instantly</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DB Schema Tab */}
      {activeTab === 'schema' && (
        <div id="spec-schema-section" className="mt-6 space-y-6 animate-fade-in">
          <div>
            <div className="flex items-center justify-between bg-slate-800 text-slate-200 px-4 py-3 rounded-t-xl border-b border-slate-700">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold font-mono">1. RELATIONAL DDL (PostgreSQL Schema)</span>
              </div>
              <button
                id="btn-copy-sql"
                onClick={handleCopySql}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded transition text-slate-100"
              >
                {copiedSql ? (
                  <>
                    <Check className="w-3.5 h-3.5 text- emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy SQL
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-300 font-mono text-xs rounded-b-xl overflow-x-auto max-h-[400px] leading-relaxed select-text">
              <code>{SQL_SCHEMA}</code>
            </pre>
          </div>

          <div>
            <div className="flex items-center justify-between bg-slate-800 text-slate-200 px-4 py-3 rounded-t-xl border-b border-slate-700 font-sans">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-bold font-mono">2. DOCUMENTS COLLECTION (MongoDB Schema)</span>
              </div>
              <button
                id="btn-copy-nosql"
                onClick={handleCopyNoSql}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded transition text-slate-100"
              >
                {copiedNoSql ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy NoSQL
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-slate-900 text-slate-300 font-mono text-xs rounded-b-xl overflow-x-auto max-h-[400px] leading-relaxed select-text">
              <code>{NOSQL_SCHEMA}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Ranking Algorithm Tab */}
      {activeTab === 'ranking' && (
        <div id="spec-ranking-section" className="mt-6 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-3">
              <Network className="w-5 h-5 text-indigo-500" /> Smart Ranking Core Algorithm
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Justdial and local search engines maintain optimized directories where listings are not merely sorted alphabetically. Results are ranked according to a multi-variable score that filters and sorts in real-time. Or algorithm applies a mathematical scoring function:
            </p>

            {/* Score Formula Block */}
            <div className="p-5 bg-indigo-50 border border-indigo-150 rounded-xl space-y-2 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 font-mono">Ranking Score Calculation</span>
              <div className="text-slate-800 font-mono text-center py-4 bg-white/70 rounded-lg border border-indigo-100 text-sm md:text-base font-bold">
                Score = (TierWeight × 1000) + (Rating × 50) + (ReviewCount × 2) - (DistanceInKm × 15)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs pt-3 text-slate-600 leading-tight">
                <div>
                  <span className="font-extrabold text-slate-800">TierWeight:</span> Prime = 5, Free = 1. Prime tiers consistently enjoy listing priority.
                </div>
                <div>
                  <span className="font-extrabold text-slate-800">Rating:</span> Direct customer scores (0 to 5) add score velocity.
                </div>
                <div>
                  <span className="font-extrabold text-slate-800">ReviewCount:</span> Weight given to established popular businesses.
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 opacity-90">Distance Penalty:</span> Deducts point score based on distance from focal point.
                </div>
              </div>
            </div>

            {/* Step-by-Step Priority */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Procedural Execution Logic</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-1.5 font-bold text-slate-700 text-xs mb-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]">1</span>
                    Filter Stage
                  </div>
                  <p className="text-xs text-slate-500">
                    Omit any unapproved listings or listings inside different cities if user explicitly specifies static city context.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-1.5 font-bold text-slate-700 text-xs mb-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]">2</span>
                    Distance Estimation
                  </div>
                  <p className="text-xs text-slate-500">
                    If user enables simulated location or &ldquo;Near Me&rdquo;, compute Haversine miles/kilometers between user position and listing lat/lng coordinates.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-1.5 font-bold text-slate-700 text-xs mb-1.5">
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]">3</span>
                    Sort Execution
                  </div>
                  <p className="text-xs text-slate-500">
                    Execute sorted sequence with computed Score parameters, outputting verified Prime listings first, followed by high rating proximity structures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
