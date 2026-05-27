/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SubscriptionTier = 'free' | 'prime';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'searcher' | 'vendor' | 'admin';
  joinedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  description: string;
}

export interface SubCategory {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BusinessListing {
  id: string;
  ownerId: string;
  name: string;
  categoryId: string;
  subCategoryId: string;
  description: string;
  address: string;
  neighborhood: string;
  city: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  website: string;
  hours: string; // e.g. "09:00 AM - 08:00 PM"
  images: string[];
  services: string[];
  faqs: FAQ[];
  rating: number;
  reviewCount: number;
  tier: SubscriptionTier;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  listingId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  listingId: string;
  businessName: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  message: string;
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  cycle: 'monthly' | 'yearly';
  features: string[];
}

export interface Transaction {
  id: string;
  businessId: string;
  businessName: string;
  planId: string;
  planName: string;
  amount: number;
  createdAt: string;
  status: 'completed' | 'failed';
}

// Relational SQL Schema Definition
export const SQL_SCHEMA = `-- Justdial-Like Relational Database Schema (PostgreSQL)

-- Users Table (Handles multiple roles: Searcher, Vendor, Super Admin)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'searcher' CHECK (role IN ('searcher', 'vendor', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Core Categories Hierarchy
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    icon VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Sub-Categories Hierarchy
CREATE TABLE subcategories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for category searches
CREATE INDEX idx_subcategory_category ON subcategories(category_id);

-- Business Listings (Main Multitenant Catalog)
CREATE TABLE business_listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
    category_id UUID REFERENCES categories(id) ON DELETE RESTRICT,
    subcategory_id UUID REFERENCES subcategories(id) ON DELETE RESTRICT,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    address TEXT NOT NULL,
    neighborhood VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    geom GEOGRAPHY(Point, 4326) NOT NULL, -- Point geography for Near Me spatial indices
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    website VARCHAR(255),
    hours VARCHAR(100) DEFAULT '09:00 AM - 08:00 PM',
    images TEXT[] DEFAULT '{}', -- URLs vector for Carousel
    services TEXT[] DEFAULT '{}', -- Tags vector
    faqs JSONB DEFAULT '[]', -- JSON serialization of FAQS [{q: "", a: ""}]
    rating NUMERIC(3, 2) DEFAULT 0.0 CHECK (rating >= 0 AND rating <= 5),
    review_count INTEGER DEFAULT 0 CHECK (review_count >= 0),
    tier VARCHAR(10) NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'prime')),
    is_verified BOOLEAN DEFAULT FALSE,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Geo-spatial Index for 'Near Me' lookups and Ranking Indexes
CREATE INDEX idx_business_geom ON business_listings USING GIST (geom);
CREATE INDEX idx_business_ranking ON business_listings (tier DESC, rating DESC, review_count DESC);
CREATE INDEX idx_business_category_search ON business_listings (subcategory_id) WHERE is_approved = TRUE;

-- Subscriptions Table
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES business_listings(id) ON DELETE CASCADE,
    plan_name VARCHAR(50) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    cycle VARCHAR(20) NOT NULL CHECK (cycle IN ('monthly', 'yearly')),
    start_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    auto_renew BOOLEAN DEFAULT TRUE,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled'))
);

-- Lead Inquiry Table (Inquiries route to vendors)
CREATE TABLE inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID REFERENCES business_listings(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_inquiries_listing ON inquiries(listing_id);

-- Business Reviews Table (Requires Admin Moderator approval check)
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID REFERENCES business_listings(id) ON DELETE CASCADE,
    user_name VARCHAR(100) NOT NULL,
    user_email VARCHAR(150) NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_listing ON reviews(listing_id, is_approved);
`;

// Relational NoSQL Schema Definition
export const NOSQL_SCHEMA = `// Justdial-Like Document-Based Schema (MongoDB)

// 1. Users Collection
{
  "_id": ObjectId("647a..."),
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+15551234567",
  "role": "vendor", // searcher | vendor | admin
  "createdAt": ISODate("2026-01-10T08:00:00Z")
}

// 2. Categories Collection (Stores Category tree)
{
  "_id": ObjectId("647b..."),
  "name": "Healthcare",
  "icon": "HeartPulse",
  "description": "Doctors, Dentists, Hospitals and Wellness centers",
  "subcategories": [
    { "_id": ObjectId("647c..."), "name": "Dentists", "slug": "dentists" },
    { "_id": ObjectId("647d..."), "name": "Cardiologists", "slug": "cardiologists" }
  ]
}

// 3. Listings Collection (Includes coordinates, nested reviews summary & tier rating structures)
{
  "_id": ObjectId("647e..."),
  "ownerId": ObjectId("647a..."),
  "categoryId": ObjectId("647b..."),
  "subCategoryId": ObjectId("647c..."),
  "name": "Apex Dental Clinic",
  "description": "State-of-the-art dental solutions for family wellness.",
  "contact": {
    "phone": "+15559876543",
    "email": "info@apexdental.com",
    "website": "https://apexdental.com"
  },
  "address": {
    "street": "123 Health Ave, Suite A",
    "neighborhood": "Delhi NCR",
    "city": "New Delhi",
    "location": {
      "type": "Point",
      "coordinates": [77.2177, 28.6304] // [longitude, latitude] for geospatial requests
    }
  },
  "hours": "09:00 AM - 06:00 PM",
  "images": [
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09"
  ],
  "services": ["Teeth Whitening", "Invisalign", "Dental Implants", "Root Canal"],
  "faqs": [
    { "q": "Do you accept insurance?", "a": "Yes, we accept major local providers." }
  ],
  "tier": "prime", // free | prime
  "isVerified": true,
  "isApproved": true,
  "rating": 4.8,
  "reviewCount": 18,
  "subscription": {
    "status": "active",
    "endDate": ISODate("2027-05-27T00:00:00Z"),
    "autoRenew": true
  },
  "createdAt": ISODate("2026-03-01T10:15:00Z")
}

// Indexes setup for MongoDB:
// db.listings.createIndex({ "address.location": "2dsphere" })
// db.listings.createIndex({ "tier": -1, "rating": -1, "reviewCount": -1 })
// db.listings.createIndex({ "subCategoryId": 1, "isApproved": 1 })
`;
