/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BusinessListing, FAQ, Inquiry, SubscriptionPlan, Transaction, Category, SubCategory } from '../types.ts';
import { SUBSCRIPTION_PLANS } from '../data.ts';
import { Landmark, Smartphone, FileText, Plus, Trash2, Award, ShieldCheck, Mail, Phone, Lock, Eye, Building2, CheckCircle2, DollarSign, KeyRound, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

interface VendorPortalProps {
  listings: BusinessListing[];
  categories: Category[];
  subcategories: SubCategory[];
  inquiries: Inquiry[];
  transactions: Transaction[];
  onUpdateListing: (listing: BusinessListing) => void;
  onCreateListing: (listing: Omit<BusinessListing, 'id' | 'rating' | 'reviewCount' | 'isApproved' | 'createdAt'>) => void;
  onPurchaseSubscription: (businessId: string, plan: SubscriptionPlan) => void;
  accessToken?: string | null;
  onGoogleSignIn?: () => void;
}

export default function VendorPortal({
  listings,
  categories,
  subcategories,
  inquiries,
  transactions,
  onUpdateListing,
  onCreateListing,
  onPurchaseSubscription,
  accessToken = null,
  onGoogleSignIn
}: VendorPortalProps) {
  // Authentication states
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loggedInBusiness, setLoggedInBusiness] = useState<BusinessListing | null>(null);
  const [otpMode, setOtpMode] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  
  // Registration Form States (Standard)
  const [newName, setNewName] = useState('');
  const [newCatId, setNewCatId] = useState('');
  const [newSubCatId, setNewSubCatId] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newNeighborhood, setNewNeighborhood] = useState('Downtown Crescent');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newWebsite, setNewWebsite] = useState('');
  const [newHours, setNewHours] = useState('09:00 AM - 06:00 PM');
  const [newServiceInput, setNewServiceInput] = useState('');
  const [newServices, setNewServices] = useState<string[]>([]);
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');
  const [newFaqs, setNewFaqs] = useState<FAQ[]>([]);

  // Editing profile state
  const [activeTab, setActiveTab] = useState<'details' | 'subscription' | 'leads'>('details');
  const [editedServices, setEditedServices] = useState<string[]>([]);
  const [editedFaqs, setEditedFaqs] = useState<FAQ[]>([]);
  const [editSuccessMsg, setEditSuccessMsg] = useState('');

  // Service helper add/remove
  const handleAddService = (editMode = false) => {
    if (!newServiceInput.trim()) return;
    if (editMode) {
      setEditedServices([...editedServices, newServiceInput.trim()]);
    } else {
      setNewServices([...newServices, newServiceInput.trim()]);
    }
    setNewServiceInput('');
  };

  const handleRemoveService = (idx: number, editMode = false) => {
    if (editMode) {
      setEditedServices(editedServices.filter((_, i) => i !== idx));
    } else {
      setNewServices(newServices.filter((_, i) => i !== idx));
    }
  };

  // FAQ helper add/remove
  const handleAddFaq = (editMode = false) => {
    if (!faqQ.trim() || !faqA.trim()) return;
    const newFaq: FAQ = { question: faqQ.trim(), answer: faqA.trim() };
    if (editMode) {
      setEditedFaqs([...editedFaqs, newFaq]);
    } else {
      setNewFaqs([...newFaqs, newFaq]);
    }
    setFaqQ('');
    setFaqA('');
  };

  const handleRemoveFaq = (idx: number, editMode = false) => {
    if (editMode) {
      setEditedFaqs(editedFaqs.filter((_, i) => i !== idx));
    } else {
      setNewFaqs(newFaqs.filter((_, i) => i !== idx));
    }
  };

  // Fast-track demo options
  const handleFastTrackLogin = (listingId: string) => {
    const listObj = listings.find(l => l.id === listingId);
    if (listObj) {
      setLoggedInBusiness(listObj);
      setEditedServices(listObj.services || []);
      setEditedFaqs(listObj.faqs || []);
      setPhone(listObj.phone);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const matched = listings.find(l => {
      const matchPhone = l.phone.replace(/[^0-9]/g, '');
      return matchPhone.includes(cleanPhone) || cleanPhone.includes(matchPhone);
    });

    if (matched) {
      setOtpMode(true);
      setOtpError('');
    } else {
      alert('This telephone number is not matching any loaded seed business. For testing, please register a new business or click one of the preloaded quick login options below.');
    }
  };

  // Confirm Simulated OTP Verification Code
  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '1234' || otpCode === '123456' || otpCode.trim() !== '') {
      // Find the matched listing based on phone search
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      const matched = listings.find(l => l.phone.replace(/[^0-9]/g, '').includes(cleanPhone));
      if (matched) {
        setLoggedInBusiness(matched);
        setEditedServices(matched.services || []);
        setEditedFaqs(matched.faqs || []);
        setOtpMode(false);
      }
    } else {
      setOtpError('Invalid Code. Enter dummy value to complete sandbox validation.');
    }
  };

  // Handle registration submission
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newCatId || !newSubCatId || !newPhone) {
      alert('Please fill out all mandatory fields.');
      return;
    }
    const newBiz: Omit<BusinessListing, 'id' | 'rating' | 'reviewCount' | 'isApproved' | 'createdAt'> = {
      ownerId: 'owner-custom',
      name: newName,
      categoryId: newCatId,
      subCategoryId: newSubCatId,
      description: newDesc || `${newName} is a trusted provider of high-quality services in India.`,
      address: newAddress || 'Central Block Mall',
      neighborhood: newNeighborhood,
      city: newNeighborhood || 'New Delhi',
      lat: 28.6304 + (Math.random() - 0.5) * 0.015, // random near India center
      lng: 77.2177 + (Math.random() - 0.5) * 0.015,
      phone: newPhone,
      email: newEmail,
      website: newWebsite,
      hours: newHours,
      images: [
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=80'
      ],
      services: newServices,
      faqs: newFaqs,
      tier: 'free',
      isVerified: false
    };

    onCreateListing(newBiz);
    
    // Quick login to newly created listing (must lookup list from parent)
    alert(`Success! business "${newName}" submitted. Important: It goes into the Admin moderation queue first. However, we have logged you in automatically so you can purchase prime tier status!`);
    
    // Find matching listing or wait
    setAuthMode('login');
    setPhone(newPhone);
    setOtpMode(false);
    
    // Reset fields
    setNewName('');
    setNewCatId('');
    setNewSubCatId('');
    setNewDesc('');
    setNewAddress('');
    setNewPhone('');
    setNewEmail('');
    setNewWebsite('');
    setNewServices([]);
    setNewFaqs([]);
  };

  // Save changes to current listing
  const handleUpdateSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (loggedInBusiness) {
      const updated: BusinessListing = {
        ...loggedInBusiness,
        services: editedServices,
        faqs: editedFaqs
      };
      onUpdateListing(updated);
      setEditSuccessMsg('Business metadata saved successfully into directory.');
      setLoggedInBusiness(updated);
      setTimeout(() => setEditSuccessMsg(''), 3000);
    }
  };

  // Buy Prime Subscription tier
  const handleUpgradeTier = (plan: SubscriptionPlan) => {
    if (loggedInBusiness) {
      onPurchaseSubscription(loggedInBusiness.id, plan);
      // Update local copy tier status representation
      const updated: BusinessListing = {
        ...loggedInBusiness,
        tier: 'prime',
        isVerified: true // Upgrading prime auto-validates identity
      };
      setLoggedInBusiness(updated);
      alert(`Success! Upgraded to Prime! Transacted ₹${plan.price} to India directory catalog. Verified Badge & Weight modifiers applied.`);
    }
  };

  // Logout routine
  const handleLogout = () => {
    setLoggedInBusiness(null);
    setPhone('');
    setOtpMode(false);
    setOtpCode('');
  };

  // Find businessspecific leads
  const businessInquiries = loggedInBusiness
    ? inquiries.filter(inq => inq.listingId === loggedInBusiness.id)
    : [];

  const businessTransactions = loggedInBusiness
    ? transactions.filter(tx => tx.businessId === loggedInBusiness.id)
    : [];

  // Workspace Chat notification states
  const [chatSpaces, setChatSpaces] = useState<{name: string, displayName: string}[]>([]);
  const [selectedSpaceMap, setSelectedSpaceMap] = useState<Record<string, string>>({});
  const [sharingInqId, setSharingInqId] = useState<string | null>(null);
  const [shareSuccess, setShareSuccess] = useState<string | null>(null);

  // Fetch spaces dynamically when accessToken is present and valid
  React.useEffect(() => {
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

  const handleShareLeadToChat = async (inq: Inquiry) => {
    const spacePath = selectedSpaceMap[inq.id];
    if (!spacePath) {
      alert('Kindly choose a Chat Space first.');
      return;
    }
    const confirmChoice = window.confirm(`LocalSearch CRM Confirmation:\n\nDo you want to send this lead detail to Google Chat Space?`);
    if (!confirmChoice) return;

    try {
      setSharingInqId(inq.id);
      
      const messageText = `*🔥 Hot Lead Inquiry Notification - ${loggedInBusiness?.name || 'My Business'}* \n\n*Client Name:* ${inq.userName} \n*Client Phone:* ${inq.userPhone} \n*Client Email:* ${inq.userEmail || 'N/A'} \n*Message:* _"${inq.message}"_ \n\n_Alert triggered via LocalSearch India B2B Directory_`;

      const res = await fetch(`https://chat.googleapis.com/v1/${spacePath}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=utf-8'
        },
        body: JSON.stringify({ text: messageText })
      });

      if (!res.ok) {
        throw new Error('API reported status: ' + res.statusText);
      }

      setShareSuccess(inq.id);
      setTimeout(() => setShareSuccess(null), 4000);
    } catch (err: any) {
      console.error(err);
      alert('Could not push inquiry to Google Chat. Details: ' + err.message);
    } finally {
      setSharingInqId(null);
    }
  };

  return (
    <div id="vendor-portal-container" className="space-y-6">
      
      {!loggedInBusiness ? (
        /* Login / Registrative Authorization screen */
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start py-8">
          
          {/* Welcome Instructions Card */}
          <div className="md:col-span-5 bg-linear-to-b from-indigo-900 to-indigo-950 text-white p-6 rounded-3xl border border-indigo-950 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/10 uppercase tracking-widest text-indigo-300">
              <KeyRound className="w-3.5 h-3.5" /> Portal Sandbox
            </span>

            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-tight">Multi-Vendor Dashboard</h2>
              <p className="text-slate-300 text-xs leading-relaxed">
                Log in to edit your business catalogue or upgrade tiers to prime. Upgraded accounts secure topmost scores, receive live phone/email inquires, and display verified icons.
              </p>
            </div>

            {/* Quick Fast-track Options */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Fast-track sandbox logins:</span>
              <div className="space-y-2">
                <button
                  type="button"
                  id="btn-fast-apex"
                  onClick={() => handleFastTrackLogin('list-apex-dental')}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold flex items-center justify-between transition cursor-pointer"
                >
                  <span className="flex items-center gap-2"><Building2 className="w-4 h-4 text-rose-300" /> Apex Family Dental (Prime)</span>
                  <span className="text-[10px] text-amber-300 uppercase font-black font-mono">Prime login</span>
                </button>

                <button
                  type="button"
                  id="btn-fast-quickfix"
                  onClick={() => handleFastTrackLogin('list-quick-fix-mobiles')}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold flex items-center justify-between transition cursor-pointer"
                >
                  <span className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-indigo-300" /> QuickFix Mobiles (Free)</span>
                  <span className="text-[10px] text-slate-350 uppercase font-bold font-mono">Free login</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tabbed Login / Register form block */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            
            {/* Header select tab */}
            <div className="flex bg-slate-100 p-1.5 rounded-xl gap-2 select-none">
              <button
                id="tab-auth-login"
                onClick={() => { setAuthMode('login'); setOtpMode(false); }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  authMode === 'login' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Log In via Phone
              </button>
              <button
                id="tab-auth-register"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  authMode === 'register' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Register Business Catalog
              </button>
            </div>

            {authMode === 'login' ? (
              /* LOGIN */
              <div id="login-sub-block" className="space-y-4">
                {otpMode ? (
                  /* SIMULATED OTP CODE INPUT */
                  <form onSubmit={handleOtpVerify} className="space-y-4">
                    <div className="p-4 bg-indigo-50 border border-indigo-150 rounded-xl text-xs space-y-1 text-slate-700">
                      <p className="font-bold">Simulated OTP Delivery</p>
                      <p>We sent a mock 6-digit confirmation code. Enter <strong>1234</strong> or any digits to sign in and bypass restrictions.</p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block">6-Digit OTP Code</label>
                      <input
                        type="text"
                        required
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="1234"
                        className="w-full text-center tracking-widest font-mono font-bold text-lg border border-slate-200 rounded-lg p-2.5 focus:border-indigo-400 focus:outline-none bg-slate-50"
                      />
                      {otpError && <p className="text-rose-600 text-xs font-bold">{otpError}</p>}
                    </div>

                    <button
                      type="submit"
                      id="btn-otp-validate-submit"
                      className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-sm cursor-pointer hover:bg-indigo-700 transition"
                    >
                      Authenticate and Enter Dashboard
                    </button>
                  </form>
                ) : (
                  /* PHONE SEED LOGIN FORM */
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider block">Registered Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 555-010-4499"
                          className="w-full pl-9 leading-none border border-slate-200 rounded-lg p-3 text-sm focus:border-indigo-400 focus:outline-none bg-slate-50"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      id="btn-vendor-login"
                      className="w-full py-2.5 bg-indigo-650 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-slate-900 transition duration-150 cursor-pointer select-none"
                    >
                      Request Verification OTP
                    </button>
                  </form>
                )}
              </div>
            ) : (
              /* REGISTRATION FORM */
              <form id="vendor-registration-form" onSubmit={handleRegisterSubmit} className="space-y-4 text-slate-700 select-none">
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-bold text-[10px] uppercase block">Business/Company Name*</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Apex Family Dental Clinic"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Sector Category*</label>
                    <select
                      required
                      value={newCatId}
                      onChange={(e) => { setNewCatId(e.target.value); setNewSubCatId(''); }}
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none bg-white text-slate-800 font-sans"
                    >
                      <option value="">Choose vertical...</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Specialization Subcategory*</label>
                    <select
                      required
                      disabled={!newCatId}
                      value={newSubCatId}
                      onChange={(e) => setNewSubCatId(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none bg-white text-slate-800 disabled:opacity-50 font-sans"
                    >
                      <option value="">Select service sub category...</option>
                      {subcategories
                        .filter(sc => sc.categoryId === newCatId)
                        .map(sc => (
                          <option key={sc.id} value={sc.id}>{sc.name}</option>
                        ))
                      }
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Phone contact*</label>
                    <input
                      type="tel"
                      required
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="+1 555-220-4100"
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Neighborhood*</label>
                    <select
                      value={newNeighborhood}
                      onChange={(e) => setNewNeighborhood(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none bg-white text-slate-800"
                    >
                      <option value="Downtown Crescent">Downtown Crescent</option>
                      <option value="Silicon Quarter">Silicon Quarter</option>
                      <option value="South Plaza">South Plaza</option>
                      <option value="Horizon Financial District">Horizon Financial District</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Contact Email</label>
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="info@apexdental.com"
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Website Url</label>
                    <input
                      type="url"
                      value={newWebsite}
                      onChange={(e) => setNewWebsite(e.target.value)}
                      placeholder="https://apexdental.com"
                      className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-bold text-[10px] uppercase block">Address</label>
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="402 Health Crescent, Suite B"
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-bold text-[10px] uppercase block">Brief Description</label>
                  <textarea
                    rows={2}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Write beautiful overview..."
                    className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:border-indigo-400 focus:outline-none text-slate-800"
                  />
                </div>

                {/* Services Tags Append */}
                <div className="space-y-2 border-t pt-3">
                  <label className="text-slate-500 font-bold text-[10px] uppercase block">Provide Services Tags</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newServiceInput}
                      onChange={(e) => setNewServiceInput(e.target.value)}
                      placeholder="e.g. Invisalign braces"
                      className="flex-1 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddService(false)}
                      className="px-3 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold rounded-lg cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {newServices.map((srv, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded-md font-semibold font-sans">
                        {srv} 
                        <button type="button" onClick={() => handleRemoveService(idx, false)} className="text-indigo-400 hover:text-indigo-700 text-xs font-black">
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* OTP Sim Alerts */}
                <div className="p-2 bg-indigo-50/50 border border-indigo-100 rounded-lg text-[10px] text-indigo-700">
                  ⚠️ <strong>Sandbox Vetting Rule:</strong> Newly created listings are held in mock queue for Admin Moderation before rendering on search tab.
                </div>

                <button
                  type="submit"
                  id="btn-register-confirm"
                  className="w-full py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs hover:bg-slate-900 duration-150 transition select-none cursor-pointer"
                >
                  Confirm and Create Listing Profile
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        /* VENDOR DASHBOARD (AUTHENTICATED) */
        <div id="vendor-dashboard-content" className="space-y-6">

          {/* Action Header bar */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-linear-to-tr from-indigo-500 to-indigo-600 text-white rounded-2xl">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-lg font-bold text-slate-800">{loggedInBusiness.name}</h1>
                  {loggedInBusiness.tier === 'prime' ? (
                    <span className="bg-amber-100 border border-amber-300 text-amber-800 text-[10px] font-extrabold px-2 py-0.2 rounded-md uppercase flex items-center gap-0.5">
                      <Award className="w-3.5 h-3.5 fill-amber-300" /> Prime Member
                    </span>
                  ) : (
                    <span className="bg-slate-100 border border-slate-200 text-slate-500 text-[10px] px-2 py-0.2 rounded-md font-bold">
                      Free Account
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">Owner dashboard panel &bull; {loggedInBusiness.neighborhood}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 select-none">
              <button
                type="button"
                id="btn-vendor-logout"
                onClick={handleLogout}
                className="px-4 py-2 border border-slate-205 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition duration-150 cursor-pointer"
              >
                Log Out
              </button>
            </div>
          </div>

          {/* Dashboard Tabs Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-4 space-y-2 select-none">
              {[
                { id: 'details', label: 'Listing Profile Editor', count: null },
                { id: 'subscription', label: 'Monetization Plan', count: null },
                { id: 'leads', label: 'Customer Lead Alerts', count: businessInquiries.length }
              ].map((subtab) => (
                <button
                  key={subtab.id}
                  id={`btn-vendor-sub-${subtab.id}`}
                  onClick={() => setActiveTab(subtab.id as any)}
                  className={`w-full text-left font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                    activeTab === subtab.id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{subtab.label}</span>
                  {subtab.count !== null && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                      activeTab === subtab.id ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-100 text-slate-650'
                    }`}>
                      {subsubCount => subtab.count} Leads
                    </span>
                  )}
                </button>
              ))}

              {/* Warning info if not approved */}
              {!loggedInBusiness.isApproved && (
                <div className="p-3 bg-amber-50 text-amber-800 rounded-xl border border-amber-200 text-[10px] flex gap-1.5 mt-4">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Listing is awaiting Admin approval. It will remain hidden from client search panels until moderation verified.</span>
                </div>
              )}
            </div>

            {/* Main Editor Workstation area */}
            <div className="lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs min-h-[400px]">
              
              {/* DETAILS EDITOR TAB */}
              {activeTab === 'details' && (
                <form id="editor-details-form" onSubmit={handleUpdateSave} className="space-y-6">
                  
                  <div className="border-b pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-slate-800">Operational metadata & Services</h2>
                      <p className="text-xs text-slate-400">Modify dynamic service tags and custom FAQ responses.</p>
                    </div>

                    <button
                      type="submit"
                      id="btn-save-meta-updates"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition active:scale-95 cursor-pointer"
                    >
                      Save Profile Changes
                    </button>
                  </div>

                  {editSuccessMsg && (
                    <div className="p-3.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-250 text-xs font-bold text-center">
                      {editSuccessMsg}
                    </div>
                  )}

                  {/* Standard Static parameters info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-500">
                    <div className="space-y-1">
                      <span className="font-semibold text-slate-400">Business Title</span>
                      <p className="text-sm font-bold text-slate-850 p-2.5 bg-slate-50 rounded-lg border border-slate-150">{loggedInBusiness.name}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-slate-400">Coordinates Segment</span>
                      <p className="text-sm font-bold text-slate-850 p-2.5 bg-slate-50 rounded-lg border border-slate-150 font-mono">lat: {loggedInBusiness.lat}, lng: {loggedInBusiness.lng}</p>
                    </div>
                  </div>

                  {/* Services edit array */}
                  <div className="space-y-3">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Specialty Offerings</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newServiceInput}
                        onChange={(e) => setNewServiceInput(e.target.value)}
                        placeholder="Add service tag (e.g. Tooth Extraction)"
                        className="flex-1 border text-xs border-slate-205 rounded-xl p-2.5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddService(true)}
                        className="px-4 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        Add Tag
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-150">
                      {editedServices.length === 0 ? (
                        <p className="text-slate-400 text-xs italic">No tags configured yet.</p>
                      ) : (
                        editedServices.map((srv, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 text-xs px-2.5 py-1 rounded-lg">
                            {srv}
                            <button
                              type="button"
                              onClick={() => handleRemoveService(idx, true)}
                              className="text-slate-400 hover:text-rose-500 font-bold"
                            >
                              &times;
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* FAQs list configurator */}
                  <div className="space-y-3">
                    <label className="text-slate-500 font-bold text-[10px] uppercase block">Interactive Profiles FAQs</label>
                    
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-500">Add New FAQ Question</span>
                        <input
                          type="text"
                          value={faqQ}
                          onChange={(e) => setFaqQ(e.target.value)}
                          placeholder="e.g. Do you offer parking slots?"
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-500">Provide Answer response</span>
                        <textarea
                          rows={2}
                          value={faqA}
                          onChange={(e) => setFaqA(e.target.value)}
                          placeholder="e.g. Yes, free park deck."
                          className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddFaq(true)}
                        className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-lg cursor-pointer"
                      >
                        Add response FAQ Pair
                      </button>
                    </div>

                    <div className="space-y-2">
                      {editedFaqs.length === 0 ? (
                        <p className="text-slate-400 text-xs italic">No FAQs registered.</p>
                      ) : (
                        editedFaqs.map((faq, idx) => (
                          <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl leading-relaxed flex justify-between items-start gap-4">
                            <div className="text-xs space-y-1">
                              <p className="font-bold text-slate-800">Q: {faq.question}</p>
                              <p className="text-slate-500">A: {faq.answer}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFaq(idx, true)}
                              className="text-slate-400 hover:text-rose-600 transition"
                            >
                              <Trash2 className="w-4 h-4 shrink-0" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </form>
              )}

              {/* MONETIZATION SUBSCRIPTION TAB */}
              {activeTab === 'subscription' && (
                <div id="vendor-tab-subscription" className="space-y-6">
                  <div>
                    <h2 className="text-base font-bold text-slate-800">Recurring Lead Subscriptions</h2>
                    <p className="text-xs text-slate-400">Configure monetization structures and unlock custom prime advantages.</p>
                  </div>

                  {loggedInBusiness.tier === 'prime' ? (
                    <div className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-250 rounded-2xl space-y-3">
                      <div className="flex items-center gap-2">
                        <Award className="w-6 h-6 text-amber-500 fill-amber-300" />
                        <div>
                          <h3 className="font-extrabold text-slate-800 text-sm">You are an active Prime Partner!</h3>
                          <p className="text-slate-500 text-xs">Enjoy topmost category search priority index scores and fully visible inquiries.</p>
                        </div>
                      </div>

                      {/* Display transactions receipts lines */}
                      {businessTransactions.length > 0 && (
                        <div className="mt-4 border-t pt-3 space-y-2.5">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Plan transaction history ledger:</p>
                          <div className="space-y-1.5 font-mono text-[10px] text-slate-600">
                            {businessTransactions.map((tx) => (
                              <div key={tx.id} className="flex justify-between p-2 bg-white rounded-lg border">
                                <span>{tx.planName} (Tx: {tx.id.substring(0, 8)})</span>
                                <span className="font-bold text-emerald-600">₹{tx.amount} Completed</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-600">
                        📋 Your business is on the <strong>Free Standard tier</strong>. Your customer inquiries are blurred out to prevent direct customer bypass routing. Upgrade to Prime today!
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {SUBSCRIPTION_PLANS.map((plan) => (
                          <div key={plan.id} className="p-5 border border-slate-200 hover:border-indigo-300 rounded-3xl bg-white space-y-4 relative flex flex-col justify-between">
                            <div className="space-y-2">
                              <h4 className="font-bold text-slate-800 text-sm">{plan.name}</h4>
                              <div className="text-2xl font-black text-indigo-600 font-mono">
                                ₹{plan.price}<span className="text-xs text-slate-400 font-medium">/{plan.cycle}</span>
                              </div>
                              <ul className="text-[10px] text-slate-500 space-y-1 pt-2">
                                {plan.features.map((ft, idx) => (
                                  <li key={idx} className="flex items-start gap-1">
                                    <span className="text-indigo-600 shrink-0 font-bold">&#10003;</span>
                                    <span>{ft}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleUpgradeTier(plan)}
                              className="w-full py-2 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition cursor-pointer select-none"
                            >
                              Upgrade status (₹{plan.price})
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* INQUIRIES LEAD TAB */}
              {activeTab === 'leads' && (
                <div id="vendor-tab-leads" className="space-y-6">
                  <div className="flex items-center justify-between border-b pb-3">
                    <div>
                      <h2 className="text-base font-bold text-slate-800">Lead Generation Inboxes</h2>
                      <p className="text-xs text-slate-400">Inquiries submitted on your public directory listing card.</p>
                    </div>
                    <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold text-slate-650">
                      Total leads: {businessInquiries.length}
                    </span>
                  </div>

                  {businessInquiries.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 italic text-xs">
                      No inquires submitted yet. Go to search index and submit a Lead Inquiry form to test instant alerts!
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {businessInquiries.map((inq) => {
                        const isFree = loggedInBusiness.tier !== 'prime';
                        
                        return (
                          <div
                            key={inq.id}
                            className={`p-5 rounded-2xl border ${
                              isFree
                                ? 'border-dashed border-indigo-200 bg-linear-to-b from-indigo-50/10 to-transparent'
                                : 'border-slate-200 bg-white'
                            } space-y-3 relative overflow-hidden`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-xs font-bold text-slate-850">{inq.userName}</p>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  {new Date(inq.createdAt).toLocaleDateString()}
                                </span>
                              </div>

                              {isFree && (
                                <span className="bg-indigo-100 text-indigo-700 text-[9px] font-extrabold px-2 py-0.5 rounded-lg select-none">
                                  LOCKED LEAD DETAILS
                                </span>
                              )}
                            </div>

                            {/* Blur logic representation for free vendors */}
                            <div className="space-y-4 text-xs">
                              <p className="text-slate-600 italic">Message: &ldquo;{inq.message}&rdquo;</p>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-100 pr-5">
                                <div className="flex items-center gap-1.5 text-slate-600">
                                  <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                  <span className={`${isFree ? 'blur-sm select-none opacity-40 font-mono' : 'font-mono'}`}>
                                    {isFree ? '+1 555-XXX-XXXX' : inq.userPhone}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-slate-600">
                                  <Mail className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                  <span className={`${isFree ? 'blur-sm select-none opacity-40 font-mono' : 'font-mono'}`}>
                                    {isFree ? 'locked@subscriber.net' : inq.userEmail || 'N/A'}
                                  </span>
                                </div>
                              </div>

                              {/* Google Chat space notifier for Prime members */}
                              {!isFree && (
                                <div className="mt-3 p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-2.5">
                                  <p className="text-[10px] font-bold text-indigo-700 tracking-wide uppercase font-mono">⚡ CRM Google Chat Broadcaster</p>
                                  {accessToken ? (
                                    <div className="flex flex-wrap items-center gap-2">
                                      <select
                                        value={selectedSpaceMap[inq.id] || ''}
                                        onChange={e => setSelectedSpaceMap({ ...selectedSpaceMap, [inq.id]: e.target.value })}
                                        className="bg-white border border-slate-200 rounded-md p-1 pr-6 text-[11px] focus:outline-none text-slate-700"
                                      >
                                        <option value="">-- Choose Space --</option>
                                        {chatSpaces.map(sp => (
                                          <option key={sp.name} value={sp.name}>
                                            {sp.displayName || sp.name}
                                          </option>
                                        ))}
                                      </select>

                                      {shareSuccess === inq.id ? (
                                        <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-1 rounded">✓ Lead Broadcasted!</span>
                                      ) : (
                                        <button
                                          type="button"
                                          onClick={() => handleShareLeadToChat(inq)}
                                          disabled={sharingInqId === inq.id}
                                          className="px-3 py-1 bg-indigo-600 hover:bg-slate-900 duration-150 text-white rounded text-[10px] font-bold cursor-pointer"
                                        >
                                          {sharingInqId === inq.id ? 'Sending...' : 'Broadcast to Space'}
                                        </button>
                                      )}
                                    </div>
                                  ) : (
                                    <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500">
                                      <span>Connect your Workspace account to enable automatic lead broadcasting.</span>
                                      <button
                                        type="button"
                                        onClick={onGoogleSignIn}
                                        className="text-xs text-indigo-600 font-bold hover:underline"
                                      >
                                        Connect Google
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>

                            {isFree && (
                              <div className="absolute inset-0 bg-slate-900/5 backdrop-blur-xs flex items-center justify-center p-4">
                                <div className="bg-white/95 border border-indigo-150 p-4 rounded-xl text-center shadow-lg max-w-sm">
                                  <Lock className="w-5 h-5 text-indigo-600 mx-auto mb-1.5" />
                                  <p className="text-[11px] font-bold text-slate-800">Upgrade to Prime Monthly or Annual</p>
                                  <p className="text-[10px] text-slate-500 mt-1">Unlock telephone values/email strings and connect instantly. Prime gets active lead triggers.</p>
                                  <button
                                    onClick={() => setActiveTab('subscription')}
                                    className="mt-2.5 px-3 py-1 bg-indigo-600 hover:bg-slate-900 duration-150 text-white rounded-lg text-[10px] font-bold"
                                  >
                                    Go to Subscription Plans
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
