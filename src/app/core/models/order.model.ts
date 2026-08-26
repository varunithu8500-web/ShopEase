import { CartItem } from './cart.model';

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
export type PaymentMethod = 'Cash on Delivery' | 'UPI' | 'Credit/Debit Card';

export interface Customer {
  fullName: string;
  email: string;
  phone: string;
}

export interface DeliveryAddress {
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  customer: Customer;
  deliveryAddress: DeliveryAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: Date;
}
