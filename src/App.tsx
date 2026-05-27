/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_SUBCATEGORIES,
  INITIAL_LISTINGS,
  INITIAL_REVIEWS,
  INITIAL_INQUIRIES,
  INITIAL_TRANSACTIONS,
  SUBSCRIPTION_PLANS,
  loadFromLocalStorage,
  saveToLocalStorage
} from './data.ts';
import { Category, SubCategory, BusinessListing, Review, Inquiry, SubscriptionPlan, Transaction } from './types.ts';
import LandingPage from './components/LandingPage.tsx';
import SearchPage from './components/SearchPage.tsx';
import ProfilePage from './components/ProfilePage.tsx';
import VendorPortal from './components/VendorPortal.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import SpecHub from './components/SpecHub.tsx';
import { Search, Building2, KeyRound, Cpu, Compass, Play, BookOpen, Star, HelpCircle, ShieldAlert, Cloud, Calendar, MessageSquare, LogOut } from 'lucide-react';

// Firebase core & auth imports
import { collection, doc, setDoc, getDocs, onSnapshot, deleteDoc } from 'firebase/firestore';
import { db, googleSignIn, logoutUser, initAuth, handleFirestoreError, OperationType } from './lib/firebase.ts';
import { User as FirebaseUser } from 'firebase/auth';

export default function App() {
  // --- STATE PERSISTENCE IN CODESPACE DB ---
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [subcategories] = useState<SubCategory[]>(INITIAL_SUBCATEGORIES);

  const [listings, setListings] = useState<BusinessListing[]>(() =>
    loadFromLocalStorage('directory_listings', INITIAL_LISTINGS)
  );

  const [reviews, setReviews] = useState<Review[]>(() =>
    loadFromLocalStorage('directory_reviews', INITIAL_REVIEWS)
  );

  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    loadFromLocalStorage('directory_inquiries', INITIAL_INQUIRIES)
  );

  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadFromLocalStorage('directory_transactions', INITIAL_TRANSACTIONS)
  );

  const [plans, setPlans] = useState<SubscriptionPlan[]>(() =>
    loadFromLocalStorage('directory_plans', SUBSCRIPTION_PLANS)
  );

  // Sync with Firestore state
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isFirebaseSyncActive, setIsFirebaseSyncActive] = useState(false);
  const [isBootstrapping, setIsBootstrapping] = useState(false);

  // Init Auth on board
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setFirebaseUser(user);
        setAccessToken(token);
        setIsFirebaseSyncActive(true);
      },
      () => {
        setFirebaseUser(null);
        setAccessToken(null);
        setIsFirebaseSyncActive(false);
      }
    );
    return () => unsubscribe();
  }, []);

  // Sync / listen to Firestore
  useEffect(() => {
    if (!isFirebaseSyncActive) return;

    // Check if empty and bootstrap collections
    const checkAndBootstrap = async () => {
      try {
        setIsBootstrapping(true);
        const snapshot = await getDocs(collection(db, 'listings'));
        if (snapshot.empty) {
          console.log('Firebase store is blank! Bootstrapping preloaded directories...');
          for (const listing of INITIAL_LISTINGS) {
            await setDoc(doc(db, 'listings', listing.id), listing);
          }
          for (const review of INITIAL_REVIEWS) {
            await setDoc(doc(db, 'reviews', review.id), review);
          }
          for (const inquiry of INITIAL_INQUIRIES) {
            await setDoc(doc(db, 'inquiries', inquiry.id), inquiry);
          }
          for (const tx of INITIAL_TRANSACTIONS) {
            await setDoc(doc(db, 'transactions', tx.id), tx);
          }
          console.log('Bootstrapping of collections complete!');
        }
      } catch (err) {
        console.error('Error bootstrapping Firestore:', err);
      } finally {
        setIsBootstrapping(false);
      }
    };

    checkAndBootstrap();

    // Listen to Firebase Collections dynamically
    const unsubListings = onSnapshot(collection(db, 'listings'), (snap) => {
      const dataList = snap.docs.map(val => val.data() as BusinessListing);
      if (dataList.length > 0) {
        setListings(dataList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'listings');
    });

    const unsubReviews = onSnapshot(collection(db, 'reviews'), (snap) => {
      const dataList = snap.docs.map(val => val.data() as Review);
      setReviews(dataList);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    });

    const unsubInquiries = onSnapshot(collection(db, 'inquiries'), (snap) => {
      const dataList = snap.docs.map(val => val.data() as Inquiry);
      setInquiries(dataList);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'inquiries');
    });

    const unsubTransactions = onSnapshot(collection(db, 'transactions'), (snap) => {
      const dataList = snap.docs.map(val => val.data() as Transaction);
      setTransactions(dataList);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'transactions');
    });

    return () => {
      unsubListings();
      unsubReviews();
      unsubInquiries();
      unsubTransactions();
    };
  }, [isFirebaseSyncActive]);

  // Sync to local storage as fallback when sync not active
  useEffect(() => {
    if (!isFirebaseSyncActive) {
      saveToLocalStorage('directory_listings', listings);
    }
  }, [listings, isFirebaseSyncActive]);

  useEffect(() => {
    if (!isFirebaseSyncActive) {
      saveToLocalStorage('directory_reviews', reviews);
    }
  }, [reviews, isFirebaseSyncActive]);

  useEffect(() => {
    if (!isFirebaseSyncActive) {
      saveToLocalStorage('directory_inquiries', inquiries);
    }
  }, [inquiries, isFirebaseSyncActive]);

  useEffect(() => {
    if (!isFirebaseSyncActive) {
      saveToLocalStorage('directory_transactions', transactions);
    }
  }, [transactions, isFirebaseSyncActive]);

  useEffect(() => {
    saveToLocalStorage('directory_plans', plans);
  }, [plans]);

  // Auth Triggers
  const handleGoogleConnect = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setFirebaseUser(result.user);
        setAccessToken(result.accessToken);
        setIsFirebaseSyncActive(true);
      }
    } catch (e) {
      console.error(e);
      alert('Failed to authorize via Google OAuth login. Review applet config settings.');
    }
  };

  const handleGoogleDisconnect = async () => {
    try {
      await logoutUser();
      setFirebaseUser(null);
      setAccessToken(null);
      setIsFirebaseSyncActive(false);
    } catch (e) {
      console.error(e);
    }
  };

  // --- NAVIGATION & PORTAL ROUTING STATE ---
  const [activePortal, setActivePortal] = useState<'searcher' | 'vendor' | 'admin' | 'spec'>('searcher');
  const [currentView, setCurrentView] = useState<'home' | 'results' | 'profile'>('home');
  
  // Search parameters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLocation, setActiveLocation] = useState('All India');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState('');
  const [gpsActive, setGpsActive] = useState(false);

  // Profile zoom selection
  const [selectedBusinessId, setSelectedBusinessId] = useState('');

  // --- INTERNAL CORE FUNCTION ACTIONS ---

  // Handle Home Search submit
  const handleHomeSearch = (query: string, location: string, nearMe: boolean) => {
    setSearchQuery(query);
    setActiveLocation(location);
    setGpsActive(nearMe);
    
    // Attempt automatic category mapping based on user inputs
    const cleanQ = query.toLowerCase();
    const matchedCategory = categories.find(c => c.name.toLowerCase().includes(cleanQ));
    const matchedSubCategory = subcategories.find(sc => sc.name.toLowerCase().includes(cleanQ));

    if (matchedSubCategory) {
      setSelectedCategoryId(matchedSubCategory.categoryId);
      setSelectedSubCategoryId(matchedSubCategory.id);
    } else if (matchedCategory) {
      setSelectedCategoryId(matchedCategory.id);
      setSelectedSubCategoryId('');
    } else {
      setSelectedCategoryId('');
      setSelectedSubCategoryId('');
    }

    setCurrentView('results');
  };

  // Direct category card selection
  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setSelectedSubCategoryId('');
    setSearchQuery('');
    setCurrentView('results');
  };

  // Click on a specific business listing profile
  const handleSelectBusiness = (id: string) => {
    setSelectedBusinessId(id);
    setCurrentView('profile');
  };

  // Lead inquiry submitted on Search Results item card or Business Profile page
  const handleAddInquiry = async (
    listingId: string,
    businessName: string,
    name: string,
    phone: string,
    email: string,
    message: string
  ) => {
    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      listingId,
      businessName,
      userName: name,
      userPhone: phone,
      userEmail: email,
      message,
      createdAt: new Date().toISOString()
    };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'inquiries', newInq.id), newInq);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `inquiries/${newInq.id}`);
      }
    } else {
      setInquiries(prev => [newInq, ...prev]);
    }
  };

  // Add review from a profile page (starts as pending validation)
  const handleAddReview = async (
    listingId: string,
    name: string,
    email: string,
    rating: number,
    comment: string
  ) => {
    const newReview: Review = {
      id: `rev-added-${Date.now()}`,
      listingId,
      userName: name,
      userEmail: email,
      rating,
      comment,
      isApproved: false, // Moderated review approval flow
      createdAt: new Date().toISOString()
    };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'reviews', newReview.id), newReview);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `reviews/${newReview.id}`);
      }
    } else {
      setReviews(prev => [newReview, ...prev]);
    }
  };

  // --- RECALCULATE RATINGS RATING PROCESSOR ---
  // When an admin approves or rejects review stars, recompute aggregate stars criteria
  const runRecalculatedRating = async (listingId: string, updatedReviews: Review[]) => {
    const businessApprovedReviews = updatedReviews.filter(r => r.listingId === listingId && r.isApproved);
    
    const targetListing = listings.find(item => item.id === listingId);
    if (!targetListing) return;

    let computedRating = 0.0;
    if (businessApprovedReviews.length > 0) {
      const sum = businessApprovedReviews.reduce((acc, curr) => acc + curr.rating, 0);
      computedRating = Number((sum / businessApprovedReviews.length).toFixed(1));
    }

    const updatedListing = {
      ...targetListing,
      rating: computedRating,
      reviewCount: businessApprovedReviews.length
    };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'listings', listingId), updatedListing);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `listings/${listingId}`);
      }
    } else {
      setListings(prev => prev.map(item => item.id === listingId ? updatedListing : item));
    }
  };

  // --- VENDOR ACTIONS ---
  
  // Save listing changes from the Vendor Portal
  const handleUpdateVendorListing = async (updated: BusinessListing) => {
    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'listings', updated.id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `listings/${updated.id}`);
      }
    } else {
      setListings(prev => prev.map(l => (l.id === updated.id ? updated : l)));
    }
  };

  // Register a brand new business listing
  const handleCreateVendorListing = async (newListingInfo: Omit<BusinessListing, 'id' | 'rating' | 'reviewCount' | 'isApproved' | 'createdAt'>) => {
    const customId = `list-user-${Date.now()}`;
    const completeListing: BusinessListing = {
      ...newListingInfo,
      id: customId,
      rating: 0.0,
      reviewCount: 0,
      isApproved: false, // Needs Super Admin approving first
      createdAt: new Date().toISOString()
    };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'listings', completeListing.id), completeListing);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `listings/${completeListing.id}`);
      }
    } else {
      setListings(prev => [completeListing, ...prev]);
    }
  };

  // Purchase Prime subscription tier inside Vendor dashboard
  const handlePurchaseSubscription = async (businessId: string, plan: SubscriptionPlan) => {
    // Generate transaction receipt line
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      businessId,
      businessName: listings.find(l => l.id === businessId)?.name || 'Preloaded Business Corp',
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      createdAt: new Date().toISOString(),
      status: 'completed'
    };

    const target = listings.find(l => l.id === businessId);
    if (!target) return;
    const updatedListing = {
      ...target,
      tier: 'prime',
      isVerified: true // automatically verifies ownership identity
    };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'transactions', newTx.id), newTx);
        await setDoc(doc(db, 'listings', businessId), updatedListing);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `transactions/${newTx.id}`);
      }
    } else {
      setTransactions(prev => [newTx, ...prev]);
      setListings(prev => prev.map(l => l.id === businessId ? updatedListing : l));
    }
  };

  // --- ADMIN ACTIONS ---

  // Approve a brand new unapproved vendor business listing
  const handleApproveListing = async (id: string) => {
    const target = listings.find(l => l.id === id);
    if (!target) return;
    const updated = { ...target, isApproved: true };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'listings', id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `listings/${id}`);
      }
    } else {
      setListings(prev => prev.map(l => (l.id === id ? updated : l)));
    }
  };

  // Reject / Spam candidate listings
  const handleRejectListing = async (id: string) => {
    if (isFirebaseSyncActive) {
      try {
        await deleteDoc(doc(db, 'listings', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `listings/${id}`);
      }
    } else {
      setListings(prev => prev.filter(l => l.id !== id));
    }
  };

  // Approve pending customer review comments
  const handleApproveReview = async (id: string) => {
    const updated = reviews.map(r => (r.id === id ? { ...r, isApproved: true } : r));
    const targetReview = reviews.find(r => r.id === id);
    if (!targetReview) return;
    const updatedReview = { ...targetReview, isApproved: true };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'reviews', id), updatedReview);
        await runRecalculatedRating(targetReview.listingId, updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `reviews/${id}`);
      }
    } else {
      setReviews(updated);
      runRecalculatedRating(targetReview.listingId, updated);
    }
  };

  // Clear review spam
  const handleRejectReview = async (id: string) => {
    const reviewObj = reviews.find(r => r.id === id);
    if (!reviewObj) return;
    const updated = reviews.filter(r => r.id !== id);

    if (isFirebaseSyncActive) {
      try {
        await deleteDoc(doc(db, 'reviews', id));
        await runRecalculatedRating(reviewObj.listingId, updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
      }
    } else {
      setReviews(updated);
      runRecalculatedRating(reviewObj.listingId, updated);
    }
  };

  // Force downgrade expired active Prime accounts back to Free
  const handleDowngradeListing = async (id: string) => {
    const target = listings.find(l => l.id === id);
    if (!target) return;
    const updated = { ...target, tier: 'free' };

    if (isFirebaseSyncActive) {
      try {
        await setDoc(doc(db, 'listings', id), updated);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `listings/${id}`);
      }
    } else {
      setListings(prev => prev.map(l => (l.id === id ? updated : l)));
    }
  };

  // Modify subscription plans price tag
  const handleUpdatePlanPrice = (planId: string, newPrice: number) => {
    setPlans(prev =>
      prev.map(p => (p.id === planId ? { ...p, price: newPrice } : p))
    );
  };

  // Setup mock inquiry popup opening function for easy routing from Profile page
  const [profileInquiryId, setProfileInquiryId] = useState<{ id: string; name: string } | null>(null);
  
  const handleOpenInquiryFromProfile = (id: string, name: string) => {
    setProfileInquiryId({ id, name });
    setActivePortal('searcher');
    setCurrentView('results');
  };

  const activeProfileObj = listings.find(l => l.id === selectedBusinessId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none antialiased">
      
      {/* Top Main Navigation Header Bar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Platform Branding Logo */}
          <div 
            onClick={() => { setActivePortal('searcher'); setCurrentView('home'); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-2 bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-xl text-white shadow-md shadow-indigo-600/10">
              <Search className="w-5 h-5 group-hover:rotate-12 duration-200" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-800">
                Local<span className="text-indigo-600">Search</span>
              </span>
              <span className="text-[10px] bg-indigo-50 border border-indigo-150 text-indigo-700 font-bold px-1.5 py-0.2 rounded-md uppercase ml-1.5 font-mono">
                B2B/B2C Digital Directory & Sandbox
              </span>
            </div>
          </div>

          {/* Segmented Controller Role Switcher */}
          <div className="flex flex-wrap items-center gap-4 text-slate-650">
            <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-sans font-semibold border text-slate-600 border-slate-250 z-10 select-none">
              
              <button
                id="role-switch-searcher"
                onClick={() => { setActivePortal('searcher'); setCurrentView('home'); }}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  activePortal === 'searcher'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" /> Find Services
              </button>

              <button
                id="role-switch-vendor"
                onClick={() => setActivePortal('vendor')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  activePortal === 'vendor'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" /> Vendor Hub
              </button>

              <button
                id="role-switch-admin"
                onClick={() => setActivePortal('admin')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  activePortal === 'admin'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                <KeyRound className="w-4 h-4 shrink-0" /> Super Admin
              </button>

              <button
                id="role-switch-spec"
                onClick={() => setActivePortal('spec')}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                  activePortal === 'spec'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'hover:text-slate-900'
                }`}
              >
                <Cpu className="w-4 h-4 shrink-0" /> Systems Spec DDL
              </button>
            </div>

            {/* Header Google Sign In button */}
            <div className="flex items-center gap-2">
              {isFirebaseSyncActive && firebaseUser ? (
                <div className="flex items-center gap-2 bg-slate-100 py-1.5 px-3 rounded-xl border border-slate-200 text-xs text-slate-705">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="font-bold hidden md:inline truncate max-w-[120px]">{firebaseUser.displayName || 'Synced User'}</span>
                  <button 
                    onClick={handleGoogleDisconnect}
                    className="p-1 text-slate-400 hover:text-rose-600 hover:bg-slate-200 rounded transition"
                    title="Disconnect Google Account"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleConnect}
                  className="bg-white hover:bg-slate-50 border border-slate-200 py-1.5 px-3.5 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-xs duration-100 hover:border-slate-300"
                >
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 shrink-0">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                  </svg>
                  Connect Workspace
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Integration Context Banner */}
      <div className="bg-indigo-600/5 border-b border-indigo-600/10 text-center py-2 px-4 flex items-center justify-center gap-2 text-xs">
        {isFirebaseSyncActive && firebaseUser ? (
          <>
            <Cloud className="w-4 h-4 text-emerald-500" />
            <span className="text-indigo-805 font-medium">
              Synced with Live Firestore &bull; Google Calendar &amp; Google Chat workspaces connected!
            </span>
          </>
        ) : (
          <>
            <Cloud className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 font-medium font-sans">
              Offline Mode (LocalStorage Database) &bull; <button onClick={handleGoogleConnect} className="text-indigo-600 font-black hover:underline cursor-pointer">Enable Google Cloud Auth</button> for Calendar booking &amp; Chat integration.
            </span>
          </>
        )}
        {isBootstrapping && (
          <span className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-indigo-600 ml-1"></span>
        )}
      </div>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW ROUTING DECISION MATRIX */}
        
        {/* SPECIFICATION HUB VIEW */}
        {activePortal === 'spec' && (
          <SpecHub />
        )}

        {/* ADMIN DISPATCH PANEL VIEW */}
        {activePortal === 'admin' && (
          <AdminDashboard
            listings={listings}
            reviews={reviews}
            transactions={transactions}
            plans={plans}
            onApproveListing={handleApproveListing}
            onRejectListing={handleRejectListing}
            onApproveReview={handleApproveReview}
            onRejectReview={handleRejectReview}
            onDowngradeListing={handleDowngradeListing}
            onUpdatePlanPrice={handleUpdatePlanPrice}
          />
        )}

        {/* VENDOR DASHBOARD WORKSTATION */}
        {activePortal === 'vendor' && (
          <VendorPortal
            listings={listings}
            categories={categories}
            subcategories={subcategories}
            inquiries={inquiries}
            transactions={transactions}
            onUpdateListing={handleUpdateVendorListing}
            onCreateListing={handleCreateVendorListing}
            onPurchaseSubscription={handlePurchaseSubscription}
            accessToken={accessToken}
            onGoogleSignIn={handleGoogleConnect}
          />
        )}

        {/* SEARCH DIRECTORY PORTALS */}
        {activePortal === 'searcher' && (
          <>
            {currentView === 'home' && (
              <LandingPage
                categories={categories}
                listings={listings}
                onSearch={handleHomeSearch}
                onSelectCategory={handleSelectCategory}
                onSelectBusiness={handleSelectBusiness}
                gpsActive={gpsActive}
                onToggleGps={() => setGpsActive(!gpsActive)}
              />
            )}

            {currentView === 'results' && (
              <SearchPage
                categories={categories}
                subcategories={subcategories}
                listings={listings}
                selectedCategoryId={selectedCategoryId}
                selectedSubCategoryId={selectedSubCategoryId}
                searchQuery={searchQuery}
                activeLocation={activeLocation}
                gpsActive={gpsActive}
                onSelectBusiness={handleSelectBusiness}
                onSubmitInquiry={handleAddInquiry}
                onClearFilters={() => {
                  setSelectedCategoryId('');
                  setSelectedSubCategoryId('');
                  setSearchQuery('');
                  setGpsActive(false);
                  setActiveLocation('All India');
                }}
              />
            )}

            {currentView === 'profile' && activeProfileObj && (
              <ProfilePage
                business={activeProfileObj}
                reviews={reviews}
                categories={categories}
                onAddReview={handleAddReview}
                onBack={() => setCurrentView(searchQuery || selectedCategoryId ? 'results' : 'home')}
                onOpenInquiry={handleOpenInquiryFromProfile}
                accessToken={accessToken}
                firebaseUser={firebaseUser}
                onGoogleSignIn={handleGoogleConnect}
              />
            )}
          </>
        )}
      </main>

      {/* Platform Footer details */}
      <footer className="bg-slate-900 text-slate-400 py-10 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-center md:text-left select-none">
          <div className="space-y-1.5">
            <span className="text-sm font-black tracking-tight text-white">
              Local<span className="text-indigo-400">Search</span> Directory
            </span>
            <p>An elite simulated multi-role architecture following professional design principles.</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[10px] text-slate-500">System Time Context: 2026-05-27 UTC &bull; Verified Sandbox Mode</p>
            <p className="text-[10px] text-slate-500">PostgreSQL DDL schema and MongoDB specimens compiled in Developer Specs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
