import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  toastMessage = '';
  toastVisible = false;

  categories = [
    { name: 'Electronics', icon: '💻', bg: '#EEF2FF', color: '#6C63FF', desc: '120+ Products' },
    { name: 'Fashion',     icon: '👗', bg: '#FFF0F5', color: '#FF6584', desc: '200+ Products' },
    { name: 'Beauty',      icon: '💄', bg: '#FFF8F0', color: '#FF9A3C', desc: '80+ Products' },
    { name: 'Home & Kitchen', icon: '🏠', bg: '#F0FFF4', color: '#22c55e', desc: '150+ Products' },
    { name: 'Sports',      icon: '⚽', bg: '#F0F9FF', color: '#0ea5e9', desc: '90+ Products' },
    { name: 'Accessories', icon: '👜', bg: '#FDF4FF', color: '#a855f7', desc: '100+ Products' }
  ];

  features = [
    { icon: '🚚', title: 'Free Shipping', desc: 'On orders above ₹500. Pan India delivery.' },
    { icon: '🔒', title: 'Secure Payment', desc: 'Your payment info is always safe with us.' },
    { icon: '⭐', title: 'Quality Products', desc: 'Curated products from trusted brands.' },
    { icon: '↩️', title: 'Easy Returns', desc: '7-day hassle-free return policy.' }
  ];

  constructor(private productService: ProductService, private router: Router, private cartService: CartService) {}

  ngOnInit(): void {
    this.featuredProducts = this.productService.getFeatured();
  }

  navigateToCategory(category: string): void {
    this.router.navigate(['/products'], { queryParams: { category } });
  }

  onAddedToCart(product: Product): void {
    this.showToast(`"${product.name}" added to cart!`);
  }

  showToast(message: string): void {
    this.toastMessage = message;
    this.toastVisible = true;
    setTimeout(() => (this.toastVisible = false), 3000);
  }
}
