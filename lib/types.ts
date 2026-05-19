export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Closed' | 'Lost';
export type LeadSource = 'Website' | 'Ads' | 'Call' | 'Referral' | 'Walk-in';
export type PropertyType = 'Residential' | 'Commercial' | 'Plot' | 'Villa';
export type PropertyStatus = 'Available' | 'Sold' | 'Rented' | 'Under Negotiation';
export type DealStage = 'Inquiry' | 'Negotiation' | 'Agreement' | 'Closed';
export type UserRole = 'Admin' | 'Manager' | 'Agent';
export type ClientType = 'Buyer' | 'Seller' | 'Renter';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  budget: number;
  source: LeadSource;
  status: LeadStatus;
  agentId: string;
  preferences: string;
  createdAt: string;
  followUpDate: string;
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  status: PropertyStatus;
  location: string;
  price: number;
  size: number;
  bedrooms?: number;
  bathrooms?: number;
  amenities: string[];
  agentId: string;
  image: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: ClientType;
  preferences: string;
  visitedProperties: string[];
  linkedLeadId?: string;
  createdAt: string;
}

export interface Deal {
  id: string;
  clientId: string;
  clientName: string;
  propertyId: string;
  propertyTitle: string;
  agentId: string;
  agentName: string;
  stage: DealStage;
  value: number;
  commission: number;
  createdAt: string;
  closedAt?: string;
  notes: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  leadsAssigned: number;
  dealsClosed: number;
  revenue: number;
  joinedAt: string;
}

export interface Activity {
  id: string;
  type: 'Call' | 'Email' | 'SMS' | 'Meeting' | 'Note';
  description: string;
  clientName: string;
  agentName: string;
  date: string;
  followUpDate?: string;
}
