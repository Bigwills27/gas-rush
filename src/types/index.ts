export type UserType = 'individual' | 'rider' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  type: UserType;
  memberSince?: string;
}

export interface Order {
  id: string;
  type: string;
  date: string;
  status: 'completed' | 'in-progress' | 'active';
  amount: string;
  total: string;
  duration: string;
  rating: number;
  liters: string;
  customerName?: string;
  customerAvatar?: string;
  eta?: string;
  riderName?: string;
  riderAvatar?: string;
  riderRating?: number;
  vehicle?: string;
  address?: string;
  gateCode?: string;
  paymentMethod?: string;
}

export interface CylinderProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  weight: string;
  rating: string;
  stock: string;
  image: string;
}

export interface Job {
  id: string;
  orderId: string;
  location: string;
  customerName: string;
  customerAvatar: string;
  customerRating: number;
  customerOrders: number;
  status: 'new' | 'in-progress' | 'pending';
  distance: string;
  weight: string;
  eta: string;
  pickupAddress: string;
  gateCode: string;
  pickupWindow: string;
  priority: string;
  earnings: string;
  serviceFee: string;
  tip: string;
  total: string;
  instructions: string;
  coordinates: [number, number];
}

export interface Rider {
  id: string;
  name: string;
  avatar: string;
  riderId: string;
  status: 'active' | 'offline';
  deliveries: number;
  deliveryBar: number;
  vehicle: string;
  rating: number;
}

export interface AuditLog {
  id: string;
  tagId: string;
  orderId: string;
  rider: string;
  riderAvatar: string;
  timestamp: string;
  status: 'verified' | 'in-transit' | 'scanning';
}

export interface PricingConfig {
  id: string;
  category: string;
  name: string;
  pricePerKg: string;
  refillPrice: string;
  deliveryFee: string;
  icon: string;
}
