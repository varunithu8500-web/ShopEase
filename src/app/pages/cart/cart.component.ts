import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { CartItem } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart$!: Observable<CartItem[]>;
  showClearConfirm = false;
  toastMessage = '';
  toastVisible = false;

  constructor(public cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cart$ = this.cartService.cart$;
  }

  increment(item: CartItem): void {
    if (item.quantity < item.product.stock) {
      this.cartService.updateQuantity(item.product.id, item.quantity + 1);
    }
  }

  decrement(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    }
  }

  remove(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
    this.showToast(`"${item.product.name}" removed from cart.`);
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.showClearConfirm = false;
    this.showToast('Cart cleared.');
  }

  checkout(): void { this.router.navigate(['/checkout']); }

  showToast(msg: string): void {
    this.toastMessage = msg;
    this.toastVisible = true;
    setTimeout(() => (this.toastVisible = false), 3000);
  }
}
