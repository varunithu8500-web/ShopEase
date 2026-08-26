import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products: Product[] = [
    // Electronics
    {
      id: 1, name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics',
      price: 2499, originalPrice: 3999, discount: 38, rating: 4.5, reviewCount: 1240,
      description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and hi-fi sound quality. Foldable design with padded ear cups for all-day comfort.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      stock: 45, featured: true, badge: 'Best Seller'
    },
    {
      id: 2, name: 'Smart Watch Pro Series', category: 'Electronics',
      price: 4999, originalPrice: 7999, discount: 37, rating: 4.3, reviewCount: 876,
      description: 'Feature-rich smartwatch with health monitoring, GPS tracking, sleep analysis, and 7-day battery. Water-resistant up to 50 metres. Compatible with iOS & Android.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      stock: 30, featured: true, badge: 'New Arrival'
    },
    {
      id: 3, name: 'Portable Bluetooth Speaker', category: 'Electronics',
      price: 1799, originalPrice: 2499, discount: 28, rating: 4.4, reviewCount: 654,
      description: 'Waterproof portable speaker with 360° surround sound, 12-hour playtime, built-in mic for hands-free calls, and USB-C fast charging.',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
      stock: 60, featured: true
    },
    {
      id: 4, name: 'Wireless Ergonomic Mouse', category: 'Electronics',
      price: 899, originalPrice: 1299, discount: 31, rating: 4.2, reviewCount: 428,
      description: 'Silent wireless mouse with ergonomic design, 2.4GHz connectivity, 12-month battery life, and DPI adjustment up to 1600.',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
      stock: 80, featured: false
    },
    // Fashion
    {
      id: 5, name: 'Men\'s Premium Cotton T-Shirt', category: 'Fashion',
      price: 499, originalPrice: 799, discount: 38, rating: 4.1, reviewCount: 2341,
      description: 'Made from 100% organic cotton, this crew-neck tee offers superior softness and breathability. Pre-shrunk fabric ensures a perfect fit wash after wash.',
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
      stock: 150, featured: true
    },
    {
      id: 6, name: 'Classic Denim Jacket', category: 'Fashion',
      price: 1899, originalPrice: 2999, discount: 37, rating: 4.4, reviewCount: 987,
      description: 'Timeless denim jacket crafted from premium stretch denim. Features button closure, chest pockets, and a regular fit that pairs with any outfit.',
      image: 'https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=400&h=400&fit=crop',
      stock: 75, featured: true, badge: 'Trending'
    },
    {
      id: 7, name: 'Canvas Sneakers', category: 'Fashion',
      price: 1299, originalPrice: 1799, discount: 28, rating: 4.3, reviewCount: 1567,
      description: 'Lightweight canvas sneakers with cushioned insole and rubber outsole. Available in multiple colours. Perfect for casual everyday wear.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      stock: 90, featured: false
    },
    {
      id: 8, name: 'Travel Backpack 30L', category: 'Fashion',
      price: 1599, originalPrice: 2499, discount: 36, rating: 4.5, reviewCount: 743,
      description: 'Durable 30-litre backpack with laptop compartment, USB charging port, anti-theft back pocket, and water-resistant fabric. Ideal for work, travel, or college.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      stock: 55, featured: false
    },
    // Beauty
    {
      id: 9, name: 'Deep Cleansing Face Wash', category: 'Beauty',
      price: 299, originalPrice: 449, discount: 33, rating: 4.3, reviewCount: 3240,
      description: 'Gentle daily face wash infused with neem and tea tree oil to deeply cleanse pores, remove impurities, and leave skin feeling fresh and hydrated.',
      image: 'https://images.unsplash.com/photo-1556228720-da7de24bf534?w=400&h=400&fit=crop',
      stock: 200, featured: false
    },
    {
      id: 10, name: 'Hydrating Moisturiser SPF 30', category: 'Beauty',
      price: 499, originalPrice: 699, discount: 29, rating: 4.5, reviewCount: 1876,
      description: 'Lightweight daily moisturiser with SPF 30 sun protection, hyaluronic acid, and vitamin C. Suits all skin types. Non-greasy formula for all-day hydration.',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop',
      stock: 120, featured: true, badge: 'Best Seller'
    },
    {
      id: 11, name: 'Long Lasting Perfume 100ml', category: 'Beauty',
      price: 799, originalPrice: 1199, discount: 33, rating: 4.6, reviewCount: 654,
      description: 'Luxurious eau de parfum with top notes of bergamot and jasmine, middle notes of rose, and a warm base of sandalwood and musk. Lasts up to 12 hours.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop',
      stock: 85, featured: false
    },
    {
      id: 12, name: 'Complete Hair Care Kit', category: 'Beauty',
      price: 899, originalPrice: 1399, discount: 36, rating: 4.2, reviewCount: 892,
      description: 'All-in-one hair care combo including argan oil shampoo, deep conditioner, hair mask, and serum. Repairs damaged hair and restores natural shine.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
      stock: 65, featured: false
    },
    // Home & Kitchen
    {
      id: 13, name: 'Automatic Coffee Maker', category: 'Home & Kitchen',
      price: 3499, originalPrice: 4999, discount: 30, rating: 4.4, reviewCount: 432,
      description: 'Programmable drip coffee maker with 12-cup glass carafe, adjustable brew strength, built-in timer, and keep-warm plate. Brew perfect coffee every morning.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
      stock: 35, featured: true, badge: 'New Arrival'
    },
    {
      id: 14, name: 'Insulated Water Bottle 1L', category: 'Home & Kitchen',
      price: 599, originalPrice: 899, discount: 33, rating: 4.6, reviewCount: 2187,
      description: 'Double-wall vacuum insulated stainless steel bottle that keeps drinks cold for 24 hours and hot for 12 hours. BPA-free, leak-proof lid.',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
      stock: 110, featured: false
    },
    {
      id: 15, name: 'Modular Storage Organiser Set', category: 'Home & Kitchen',
      price: 1299, originalPrice: 1899, discount: 32, rating: 4.3, reviewCount: 678,
      description: 'Set of 6 stackable organiser boxes made from eco-friendly bamboo. Perfect for kitchen, closet, or office use. Modular design for flexible arrangement.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      stock: 45, featured: false
    },
    {
      id: 16, name: 'Non-Stick Kitchen Cookware Set', category: 'Home & Kitchen',
      price: 2799, originalPrice: 3999, discount: 30, rating: 4.4, reviewCount: 543,
      description: '5-piece non-stick cookware set including fry pan, saucepan, and casserole with lids. PFOA-free coating, induction compatible, dishwasher safe.',
      image: 'https://images.unsplash.com/photo-1584990347449-39ba4f571373?w=400&h=400&fit=crop',
      stock: 28, featured: false
    },
    // Sports
    {
      id: 17, name: 'Anti-Slip Yoga Mat 6mm', category: 'Sports',
      price: 799, originalPrice: 1199, discount: 33, rating: 4.5, reviewCount: 1432,
      description: 'Premium 6mm thick yoga mat with double-sided non-slip texture, alignment lines, and carrying strap. Made from eco-friendly TPE material.',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
      stock: 75, featured: true
    },
    {
      id: 18, name: 'Professional Football Size 5', category: 'Sports',
      price: 699, originalPrice: 999, discount: 30, rating: 4.2, reviewCount: 567,
      description: 'FIFA-quality size 5 football with hand-stitched PU outer layer, latex bladder for optimal air retention, and consistent flight performance.',
      image: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?w=400&h=400&fit=crop',
      stock: 60, featured: false
    },
    {
      id: 19, name: 'Smart Fitness Band', category: 'Sports',
      price: 1999, originalPrice: 2999, discount: 33, rating: 4.3, reviewCount: 2134,
      description: 'Advanced fitness tracker with heart rate monitor, SpO2, sleep tracking, 50+ workout modes, and 7-day battery life. Water resistant, colour touch display.',
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
      stock: 55, featured: true, badge: 'Hot Deal'
    },
    {
      id: 20, name: 'Running Sports Shoes', category: 'Sports',
      price: 2299, originalPrice: 3499, discount: 34, rating: 4.4, reviewCount: 1089,
      description: 'Lightweight running shoes with breathable mesh upper, cushioned EVA midsole, and durable rubber outsole. Ergonomic design for maximum comfort during runs.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      stock: 40, featured: false
    },
    // Accessories
    {
      id: 21, name: 'Polarised UV400 Sunglasses', category: 'Accessories',
      price: 999, originalPrice: 1499, discount: 33, rating: 4.3, reviewCount: 876,
      description: 'Premium polarised sunglasses with UV400 protection, lightweight metal frame, and anti-reflective coating. Comes with a hard case and cleaning cloth.',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
      stock: 65, featured: false
    },
    {
      id: 22, name: 'Genuine Leather Slim Wallet', category: 'Accessories',
      price: 699, originalPrice: 999, discount: 30, rating: 4.4, reviewCount: 1234,
      description: 'Slim bifold wallet crafted from genuine full-grain leather. Features 6 card slots, a currency pocket, and RFID-blocking technology to protect your data.',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
      stock: 80, featured: false
    },
    {
      id: 23, name: 'Analog Minimalist Watch', category: 'Accessories',
      price: 1999, originalPrice: 2999, discount: 33, rating: 4.5, reviewCount: 543,
      description: 'Elegant minimalist watch with Japanese quartz movement, stainless steel case, sapphire crystal glass, and genuine leather strap. Water resistant 30m.',
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop',
      stock: 35, featured: true, badge: 'Premium'
    },
    {
      id: 24, name: 'Laptop Sleeve 15.6 inch', category: 'Accessories',
      price: 599, originalPrice: 899, discount: 33, rating: 4.4, reviewCount: 789,
      description: 'Water-resistant neoprene laptop sleeve with foam padding, accessory pocket, and smooth zipper. Compatible with 15-16 inch laptops and MacBooks.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      stock: 70, featured: false
    }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getFeatured(): Product[] {
    return this.products.filter(p => p.featured).slice(0, 8);
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getByCategory(category: string): Product[] {
    if (category === 'All') return this.products;
    return this.products.filter(p => p.category === category);
  }

  search(query: string): Product[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.products;
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  getRelated(product: Product, limit = 4): Product[] {
    return this.products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, limit);
  }

  getCategories(): string[] {
    return ['All', 'Electronics', 'Fashion', 'Beauty', 'Home & Kitchen', 'Sports', 'Accessories'];
  }
}
