import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'shopease_cart';
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  cart$ = this.cartSubject.asObservable();

  private loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  private update(items: CartItem[]): void {
    this.cartSubject.next(items);
    this.saveToStorage(items);
  }

  getItems(): CartItem[] {
    return this.cartSubject.getValue();
  }

  addToCart(product: Product, quantity = 1): void {
    const items = [...this.getItems()];
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx > -1) {
      items[idx] = { ...items[idx], quantity: items[idx].quantity + quantity };
    } else {
      items.push({ product, quantity });
    }
    this.update(items);
  }

  removeFromCart(productId: number): void {
    this.update(this.getItems().filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity < 1) { this.removeFromCart(productId); return; }
    const items = this.getItems().map(i =>
      i.product.id === productId ? { ...i, quantity } : i
    );
    this.update(items);
  }

  clearCart(): void {
    this.update([]);
  }

  getSubtotal(): number {
    return this.getItems().reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  getTotalDiscount(): number {
    return this.getItems().reduce((sum, i) =>
      sum + (i.product.originalPrice - i.product.price) * i.quantity, 0);
  }

  getDeliveryCharge(): number {
    return this.getSubtotal() >= 500 ? 0 : 49;
  }

  getTotal(): number {
    return this.getSubtotal() + this.getDeliveryCharge();
  }

  getItemCount(): number {
    return this.getItems().reduce((sum, i) => sum + i.quantity, 0);
  }
}
