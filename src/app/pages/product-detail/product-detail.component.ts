import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  relatedProducts: Product[] = [];
  quantity = 1;
  addingToCart = false;
  toastMessage = '';
  toastVisible = false;

  getStarClasses(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) => {
      if (i < Math.floor(rating)) return 'filled';
      if (i === Math.floor(rating) && rating % 1 >= 0.5) return 'half';
      return '';
    });
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.product = this.productService.getById(id);
      if (!this.product) { this.router.navigate(['/products']); return; }
      this.relatedProducts = this.productService.getRelated(this.product);
      this.quantity = 1;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  incrementQty(): void {
    if (this.product && this.quantity < this.product.stock) this.quantity++;
  }

  decrementQty(): void { if (this.quantity > 1) this.quantity--; }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product, this.quantity);
    this.addingToCart = true;
    this.showToast(`${this.quantity}x "${this.product.name}" added to cart!`);
    setTimeout(() => (this.addingToCart = false), 2000);
  }

  buyNow(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product, this.quantity);
    this.router.navigate(['/cart']);
  }

  showToast(msg: string): void {
    this.toastMessage = msg;
    this.toastVisible = true;
    setTimeout(() => (this.toastVisible = false), 3000);
  }

  onRelatedAddedToCart(product: Product): void {
    this.showToast(`"${product.name}" added to cart!`);
  }
}
