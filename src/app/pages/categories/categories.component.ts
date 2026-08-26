import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categories: { name: string; icon: string; bg: string; color: string; count: number }[] = [];

  private rawCategories = [
    { name: 'Electronics',   icon: '💻', bg: '#EEF2FF', color: '#6C63FF' },
    { name: 'Fashion',       icon: '👗', bg: '#FFF0F5', color: '#FF6584' },
    { name: 'Beauty',        icon: '💄', bg: '#FFF8F0', color: '#FF9A3C' },
    { name: 'Home & Kitchen',icon: '🏠', bg: '#F0FFF4', color: '#22c55e' },
    { name: 'Sports',        icon: '⚽', bg: '#F0F9FF', color: '#0ea5e9' },
    { name: 'Accessories',   icon: '👜', bg: '#FDF4FF', color: '#a855f7' }
  ];

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    const all = this.productService.getAll();
    this.categories = this.rawCategories.map(c => ({
      ...c,
      count: all.filter(p => p.category === c.name).length
    }));
  }

  navigate(name: string): void {
    this.router.navigate(['/products'], { queryParams: { category: name } });
  }
}
