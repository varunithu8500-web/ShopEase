import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';
import { CartItem } from '../models/cart.model';
import { Customer, DeliveryAddress, PaymentMethod } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly STORAGE_KEY = 'shopease_orders';

  private generateId(): string {
    return 'ORD' + Date.now().toString().slice(-8).toUpperCase();
  }

  placeOrder(
    items: CartItem[],
    customer: Customer,
    deliveryAddress: DeliveryAddress,
    paymentMethod: PaymentMethod,
    subtotal: number,
    discount: number,
    deliveryCharge: number,
    total: number
  ): Order {
    const estimated = new Date();
    estimated.setDate(estimated.getDate() + 5);

    const order: Order = {
      id: this.generateId(),
      date: new Date(),
      items: JSON.parse(JSON.stringify(items)),
      customer,
      deliveryAddress,
      paymentMethod,
      subtotal,
      discount,
      deliveryCharge,
      total,
      status: 'Processing',
      estimatedDelivery: estimated
    };

    const orders = this.getOrders();
    orders.unshift(order);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    return order;
  }

  getOrders(): Order[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(o => o.id === id);
  }
}
