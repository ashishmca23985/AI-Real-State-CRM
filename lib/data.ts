import { Lead, Property, Client, Deal, Agent, Activity } from './types';

export const agents: Agent[] = [
  { id: 'a1', name: 'Rahul Sharma', email: 'rahul@recrm.in', phone: '9876543210', role: 'Agent', avatar: 'RS', leadsAssigned: 24, dealsClosed: 8, revenue: 4200000, joinedAt: '2023-01-15' },
  { id: 'a2', name: 'Priya Verma', email: 'priya@recrm.in', phone: '9876543211', role: 'Agent', avatar: 'PV', leadsAssigned: 18, dealsClosed: 12, revenue: 7800000, joinedAt: '2022-06-10' },
  { id: 'a3', name: 'Amit Patel', email: 'amit@recrm.in', phone: '9876543212', role: 'Manager', avatar: 'AP', leadsAssigned: 31, dealsClosed: 15, revenue: 9500000, joinedAt: '2021-03-20' },
  { id: 'a4', name: 'Sneha Gupta', email: 'sneha@recrm.in', phone: '9876543213', role: 'Agent', avatar: 'SG', leadsAssigned: 12, dealsClosed: 5, revenue: 2800000, joinedAt: '2023-08-01' },
  { id: 'a5', name: 'Admin User', email: 'admin@recrm.in', phone: '9876543214', role: 'Admin', avatar: 'AU', leadsAssigned: 0, dealsClosed: 0, revenue: 0, joinedAt: '2021-01-01' },
];

export const leads: Lead[] = [
  { id: 'l1', name: 'Vikram Singh', phone: '9811223344', email: 'vikram@email.com', budget: 5000000, source: 'Website', status: 'New', agentId: 'a1', preferences: '3BHK, Gurgaon', createdAt: '2026-04-18', followUpDate: '2026-04-21' },
  { id: 'l2', name: 'Neha Kapoor', phone: '9822334455', email: 'neha@email.com', budget: 8000000, source: 'Referral', status: 'Contacted', agentId: 'a2', preferences: '4BHK, Noida', createdAt: '2026-04-15', followUpDate: '2026-04-22' },
  { id: 'l3', name: 'Rajesh Kumar', phone: '9833445566', email: 'rajesh@email.com', budget: 3000000, source: 'Ads', status: 'Qualified', agentId: 'a1', preferences: '2BHK, Delhi', createdAt: '2026-04-10', followUpDate: '2026-04-20' },
  { id: 'l4', name: 'Anjali Mehta', phone: '9844556677', email: 'anjali@email.com', budget: 12000000, source: 'Call', status: 'Closed', agentId: 'a3', preferences: 'Villa, Gurgaon', createdAt: '2026-03-20', followUpDate: '2026-04-15' },
  { id: 'l5', name: 'Sanjay Tiwari', phone: '9855667788', email: 'sanjay@email.com', budget: 6500000, source: 'Walk-in', status: 'Lost', agentId: 'a2', preferences: '3BHK, Faridabad', createdAt: '2026-03-15', followUpDate: '2026-03-30' },
  { id: 'l6', name: 'Pooja Yadav', phone: '9866778899', email: 'pooja@email.com', budget: 4500000, source: 'Website', status: 'New', agentId: 'a4', preferences: '3BHK, Noida', createdAt: '2026-04-19', followUpDate: '2026-04-23' },
  { id: 'l7', name: 'Manish Saxena', phone: '9877889900', email: 'manish@email.com', budget: 9000000, source: 'Ads', status: 'Contacted', agentId: 'a3', preferences: 'Commercial, Delhi', createdAt: '2026-04-12', followUpDate: '2026-04-21' },
  { id: 'l8', name: 'Divya Joshi', phone: '9888990011', email: 'divya@email.com', budget: 7000000, source: 'Referral', status: 'Qualified', agentId: 'a1', preferences: '4BHK, Gurgaon', createdAt: '2026-04-08', followUpDate: '2026-04-20' },
];

export const properties: Property[] = [
  { id: 'p1', title: 'Luxury Villa - Sector 57', type: 'Villa', status: 'Available', location: 'Gurgaon, Haryana', price: 12500000, size: 3200, bedrooms: 5, bathrooms: 4, amenities: ['Pool', 'Garden', 'Parking', 'Security'], agentId: 'a2', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400', createdAt: '2026-03-01' },
  { id: 'p2', title: 'Modern 3BHK Apartment', type: 'Residential', status: 'Available', location: 'Noida, UP', price: 5800000, size: 1450, bedrooms: 3, bathrooms: 2, amenities: ['Gym', 'Parking', 'Lift', 'CCTV'], agentId: 'a1', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400', createdAt: '2026-03-10' },
  { id: 'p3', title: 'Commercial Office Space', type: 'Commercial', status: 'Available', location: 'Connaught Place, Delhi', price: 18000000, size: 2800, amenities: ['Parking', '24/7 Power', 'AC', 'Cafeteria'], agentId: 'a3', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', createdAt: '2026-02-20' },
  { id: 'p4', title: 'Premium 2BHK Flat', type: 'Residential', status: 'Sold', location: 'Dwarka, Delhi', price: 3200000, size: 950, bedrooms: 2, bathrooms: 2, amenities: ['Lift', 'Parking', 'CCTV'], agentId: 'a2', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400', createdAt: '2026-01-15' },
  { id: 'p5', title: 'Plot - 200 Sq Yards', type: 'Plot', status: 'Available', location: 'Sector 85, Faridabad', price: 4200000, size: 200, amenities: ['Corner Plot', 'Park Facing'], agentId: 'a4', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400', createdAt: '2026-04-01' },
  { id: 'p6', title: 'Builder Floor - 3BHK', type: 'Residential', status: 'Under Negotiation', location: 'Vasant Kunj, Delhi', price: 8500000, size: 1800, bedrooms: 3, bathrooms: 3, amenities: ['Terrace', 'Parking', 'Modular Kitchen'], agentId: 'a1', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400', createdAt: '2026-03-25' },
];

export const clients: Client[] = [
  { id: 'c1', name: 'Anjali Mehta', phone: '9844556677', email: 'anjali@email.com', type: 'Buyer', preferences: 'Villa, 4-5BHK, Gurgaon, Budget 1.2Cr+', visitedProperties: ['p1', 'p6'], linkedLeadId: 'l4', createdAt: '2026-03-20' },
  { id: 'c2', name: 'Rohit Malhotra', phone: '9900112233', email: 'rohit@email.com', type: 'Seller', preferences: 'Looking to sell 2BHK in Noida', visitedProperties: [], createdAt: '2026-02-10' },
  { id: 'c3', name: 'Kavita Shah', phone: '9911223344', email: 'kavita@email.com', type: 'Buyer', preferences: '3BHK ready to move, Delhi/NCR', visitedProperties: ['p2', 'p4'], createdAt: '2026-03-05' },
  { id: 'c4', name: 'Deepak Nair', phone: '9922334455', email: 'deepak@email.com', type: 'Renter', preferences: 'Commercial space 1500-2000 sqft', visitedProperties: ['p3'], createdAt: '2026-04-02' },
];

export const deals: Deal[] = [
  { id: 'd1', clientId: 'c1', clientName: 'Anjali Mehta', propertyId: 'p1', propertyTitle: 'Luxury Villa - Sector 57', agentId: 'a2', agentName: 'Priya Verma', stage: 'Negotiation', value: 12500000, commission: 250000, createdAt: '2026-04-10', notes: 'Client wants price reduction of 5 lakhs' },
  { id: 'd2', clientId: 'c3', clientName: 'Kavita Shah', propertyId: 'p2', propertyTitle: 'Modern 3BHK Apartment', agentId: 'a1', agentName: 'Rahul Sharma', stage: 'Agreement', value: 5800000, commission: 116000, createdAt: '2026-04-05', notes: 'Agreement signed, waiting for loan approval' },
  { id: 'd3', clientId: 'c4', clientName: 'Deepak Nair', propertyId: 'p3', propertyTitle: 'Commercial Office Space', agentId: 'a3', agentName: 'Amit Patel', stage: 'Inquiry', value: 18000000, commission: 360000, createdAt: '2026-04-15', notes: 'Initial site visit done' },
  { id: 'd4', clientId: 'c2', clientName: 'Rohit Malhotra', propertyId: 'p4', propertyTitle: 'Premium 2BHK Flat', agentId: 'a2', agentName: 'Priya Verma', stage: 'Closed', value: 3200000, commission: 64000, createdAt: '2026-02-15', closedAt: '2026-03-20', notes: 'Deal completed successfully' },
];

export const activities: Activity[] = [
  { id: 'act1', type: 'Call', description: 'Discussed property requirements, interested in 3BHK in Gurgaon', clientName: 'Vikram Singh', agentName: 'Rahul Sharma', date: '2026-04-19', followUpDate: '2026-04-21' },
  { id: 'act2', type: 'Email', description: 'Sent property brochures for Noida listings', clientName: 'Neha Kapoor', agentName: 'Priya Verma', date: '2026-04-18' },
  { id: 'act3', type: 'Meeting', description: 'Site visit to Villa Sector 57, client liked the property', clientName: 'Anjali Mehta', agentName: 'Priya Verma', date: '2026-04-17', followUpDate: '2026-04-22' },
  { id: 'act4', type: 'SMS', description: 'Follow-up message sent for loan documentation', clientName: 'Kavita Shah', agentName: 'Rahul Sharma', date: '2026-04-16' },
  { id: 'act5', type: 'Note', description: 'Client requested floor plans and legal documents', clientName: 'Deepak Nair', agentName: 'Amit Patel', date: '2026-04-15' },
];

export const monthlyData = [
  { month: 'Nov', leads: 32, deals: 4, revenue: 1800000 },
  { month: 'Dec', leads: 28, deals: 6, revenue: 3200000 },
  { month: 'Jan', leads: 45, deals: 8, revenue: 4500000 },
  { month: 'Feb', leads: 38, deals: 7, revenue: 3900000 },
  { month: 'Mar', leads: 52, deals: 11, revenue: 6200000 },
  { month: 'Apr', leads: 41, deals: 9, revenue: 5100000 },
];

export const leadSourceData = [
  { name: 'Website', value: 35 },
  { name: 'Referral', value: 25 },
  { name: 'Ads', value: 20 },
  { name: 'Call', value: 12 },
  { name: 'Walk-in', value: 8 },
];
