import React, { createContext, useContext, useState, useCallback } from 'react';
import type { UserType, User, Order, Job, Rider, AuditLog, PricingConfig, CylinderProduct } from '@/types';

interface AppState {
  userType: UserType | null;
  currentUser: User | null;
  orders: Order[];
  jobs: Job[];
  riders: Rider[];
  auditLogs: AuditLog[];
  pricingConfigs: PricingConfig[];
  products: CylinderProduct[];
  selectedOrderId: string | null;
  selectedJobId: string | null;
}

interface AppContextType extends AppState {
  login: (userType: UserType) => void;
  logout: () => void;
  selectOrder: (id: string) => void;
  selectJob: (id: string) => void;
  placeOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  verifyTag: (tagId: string) => boolean;
  completeDelivery: (jobId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialOrders: Order[] = [
  {
    id: 'GR-9821', type: 'Premium Octane 98', date: 'Oct 24, 2023 - 14:20',
    status: 'completed', amount: '45.0 L', total: '$82.50', duration: '12 min',
    rating: 5, liters: '45.0', address: '248 North Beverly Drive, Beverly Hills',
    paymentMethod: 'Apple Pay'
  },
  {
    id: 'GR-9820', type: 'Standard Diesel', date: 'Oct 21, 2023 - 09:45',
    status: 'completed', amount: '62.2 L', total: '$104.15', duration: '18 min',
    rating: 0, liters: '62.2', address: '221B Baker Street, London',
    paymentMethod: 'Visa'
  },
  {
    id: 'GR-9819', type: 'Unleaded 95', date: 'Today - Arriving in 8 min',
    status: 'active', amount: '38.5 L', total: '$67.20', duration: '8 min',
    rating: 0, liters: '38.5', address: '742 Evergreen Terrace, West Springfield',
    paymentMethod: 'Apple Pay',
    riderName: 'Alex Johnson', riderAvatar: '/images/avatar-rider.png',
    riderRating: 4.9, vehicle: 'White Van', eta: '8 min'
  },
  {
    id: 'GR-9818', type: 'Premium Octane 98', date: 'Oct 15, 2023 - 18:10',
    status: 'completed', amount: '30.0 L', total: '$56.00', duration: '10 min',
    rating: 4, liters: '30.0', address: '1248 North Maple Ave, Los Angeles',
    paymentMethod: 'Visa'
  },
];

const initialJobs: Job[] = [
  {
    id: 'GR-9821', orderId: 'GR-9821', location: 'Oakwood Apartments',
    customerName: 'Sarah Jenkins', customerAvatar: '/images/avatar-user.png',
    customerRating: 4.9, customerOrders: 120, status: 'new',
    distance: '1.2 km', weight: '12.5 kg', eta: '12 mins',
    pickupAddress: '742 Evergreen Terrace, West Springfield, 90210',
    gateCode: '1234', pickupWindow: '10:30 AM - 11:00 AM', priority: 'High Priority',
    earnings: '$21.50', serviceFee: '$5.00', tip: '$12.00', total: '$84.50',
    instructions: 'Customer requested a contactless delivery. Please leave the nozzle locked and notify via app when complete.',
    coordinates: [34.0901, -118.4065]
  },
  {
    id: 'GR-9755', orderId: 'GR-9755', location: 'Industrial Park East',
    customerName: 'Jonathan Sterling', customerAvatar: '/images/avatar-admin.png',
    customerRating: 4.7, customerOrders: 85, status: 'in-progress',
    distance: '3.5 km', weight: '45 kg', eta: '09:45',
    pickupAddress: '88 Tech Plaza, Santa Monica, CA',
    gateCode: '4321', pickupWindow: '2:00 PM - 2:30 PM', priority: 'Normal',
    earnings: '$32.00', serviceFee: '$8.00', tip: '$15.00', total: '$142.50',
    instructions: 'Gate code: 1234. Customer requested call upon arrival.',
    coordinates: [34.0195, -118.4912]
  },
  {
    id: 'GR-9800', orderId: 'GR-9800', location: 'Riverside Estates',
    customerName: 'Marcus Richardson', customerAvatar: '/images/avatar-rider.png',
    customerRating: 5.0, customerOrders: 200, status: 'pending',
    distance: '4.8 km', weight: '15 kg (x2)', eta: 'Pending',
    pickupAddress: '15 Riverside Drive, New York, NY',
    gateCode: '0000', pickupWindow: '4:00 PM - 4:30 PM', priority: 'Normal',
    earnings: '$18.00', serviceFee: '$4.00', tip: '$8.00', total: '$78.40',
    instructions: 'Ring doorbell twice.',
    coordinates: [40.7128, -74.0060]
  },
];

const initialRiders: Rider[] = [
  { id: 'R-9021', name: 'Alex Rivera', avatar: '/images/avatar-rider.png', riderId: '#R-9021', status: 'active', deliveries: 24, deliveryBar: 80, vehicle: 'E-Bike S3', rating: 4.9 },
  { id: 'R-4432', name: 'Sarah Jenkins', avatar: '/images/avatar-user.png', riderId: '#R-4432', status: 'offline', deliveries: 18, deliveryBar: 60, vehicle: 'Scout Moto', rating: 4.7 },
  { id: 'R-1189', name: 'David Miller', avatar: '/images/avatar-admin.png', riderId: '#R-1189', status: 'active', deliveries: 31, deliveryBar: 95, vehicle: 'Van-Go 500', rating: 5.0 },
  { id: 'R-2290', name: 'Leo Zheng', avatar: '/images/avatar-rider.png', riderId: '#R-2290', status: 'active', deliveries: 12, deliveryBar: 40, vehicle: 'E-Bike S3', rating: 4.8 },
];

const initialAuditLogs: AuditLog[] = [
  { id: '1', tagId: '#G-8821-X9', orderId: 'ORD-55291', rider: 'Marcus Chen', riderAvatar: '/images/avatar-admin.png', timestamp: 'Oct 24, 2023 14:22:10 PM', status: 'verified' },
  { id: '2', tagId: '#G-7742-K1', orderId: 'ORD-55294', rider: 'Sarah Jenkins', riderAvatar: '/images/avatar-user.png', timestamp: 'Oct 24, 2023 14:18:45 PM', status: 'in-transit' },
  { id: '3', tagId: '#G-9104-L5', orderId: 'ORD-55298', rider: 'Aleksei Volkov', riderAvatar: '/images/avatar-rider.png', timestamp: 'Oct 24, 2023 14:05:12 PM', status: 'scanning' },
];

const initialPricing: PricingConfig[] = [
  { id: '1', category: 'Standard Domestic', name: '9kg Cylinder', pricePerKg: '$2.45', refillPrice: '$22.05', deliveryFee: '$5.00', icon: 'calendar' },
  { id: '2', category: 'Commercial Mid', name: '19kg Cylinder', pricePerKg: '$2.30', refillPrice: '$43.70', deliveryFee: '$7.50', icon: 'building' },
  { id: '3', category: 'Industrial High', name: '48kg Cylinder', pricePerKg: '$2.15', refillPrice: '$103.20', deliveryFee: '$15.00', icon: 'factory' },
];

const initialProducts: CylinderProduct[] = [
  { id: '1', name: '3kg Compact', description: 'Best for camping', price: '$12.50', weight: '3.0 kg', rating: '4.8/5', stock: 'High', image: '/images/cylinder-3kg.png' },
  { id: '2', name: '5kg Standard', description: 'Ideal for small families', price: '$18.00', weight: '5.0 kg', rating: '4.9/5', stock: 'High', image: '/images/cylinder-5kg.png' },
  { id: '3', name: '12.5kg Family', description: 'Monthly home supply', price: '$34.90', weight: '12.5 kg', rating: '5.0/5', stock: 'Normal', image: '/images/cylinder-12kg.png' },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    userType: null,
    currentUser: null,
    orders: initialOrders,
    jobs: initialJobs,
    riders: initialRiders,
    auditLogs: initialAuditLogs,
    pricingConfigs: initialPricing,
    products: initialProducts,
    selectedOrderId: null,
    selectedJobId: null,
  });

  const login = useCallback((userType: UserType) => {
    const users: Record<UserType, User> = {
      individual: { id: 'u1', name: 'Alex Thompson', email: 'alex@example.com', avatar: '/images/avatar-user.png', type: 'individual', memberSince: '2023' },
      rider: { id: 'r1', name: 'Alex Johnson', email: 'alex.rider@gasrush.com', avatar: '/images/avatar-rider.png', type: 'rider' },
      admin: { id: 'a1', name: 'Marcus Chen', email: 'marcus@gasrush.com', avatar: '/images/avatar-admin.png', type: 'admin' },
    };
    setState(s => ({ ...s, userType, currentUser: users[userType] }));
  }, []);

  const logout = useCallback(() => {
    setState(s => ({ ...s, userType: null, currentUser: null, selectedOrderId: null, selectedJobId: null }));
  }, []);

  const selectOrder = useCallback((id: string) => {
    setState(s => ({ ...s, selectedOrderId: id }));
  }, []);

  const selectJob = useCallback((id: string) => {
    setState(s => ({ ...s, selectedJobId: id }));
  }, []);

  const placeOrder = useCallback((order: Order) => {
    setState(s => ({ ...s, orders: [order, ...s.orders] }));
  }, []);

  const updateOrderStatus = useCallback((id: string, status: Order['status']) => {
    setState(s => ({
      ...s,
      orders: s.orders.map(o => o.id === id ? { ...o, status } : o)
    }));
  }, []);

  const verifyTag = useCallback((tagId: string) => {
    return tagId.length === 6;
  }, []);

  const completeDelivery = useCallback((jobId: string) => {
    setState(s => ({
      ...s,
      jobs: s.jobs.map(j => j.id === jobId ? { ...j, status: 'in-progress' as const } : j)
    }));
  }, []);

  return (
    <AppContext.Provider value={{
      ...state,
      login, logout, selectOrder, selectJob, placeOrder, updateOrderStatus, verifyTag, completeDelivery
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
