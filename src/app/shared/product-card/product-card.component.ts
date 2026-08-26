import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addedToCart = new EventEmitter<Product>();

  addingToCart = false;

  constructor(private cartService: CartService, private router: Router) {}

  onAddToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product);
    this.addingToCart = true;
    setTimeout(() => (this.addingToCart = false), 1500);
    this.addedToCart.emit(this.product);
  }

  onViewDetails(): void {
    this.router.navigate(['/products', this.product.id]);
  }

  /** Returns array of star classes: 'filled', 'half', '' */
  getStarClasses(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => {
      if (i < Math.floor(rating)) return 'filled';
      if (i === Math.floor(rating) && rating % 1 >= 0.5) return 'half';
      return '';
    });
  }
}
