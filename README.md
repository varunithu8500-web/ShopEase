# ShopEase – Angular E-Commerce SPA

> **"Everything you need, just a click away."**

A complete, polished, frontend-only e-commerce Single Page Application built with **Angular 22 + TypeScript**.

---

## 🎯 Project Objective

Demonstrate key concepts of **TypeScript and Angular** through a fully functional e-commerce application, including components, data binding, directives, pipes, services, routing, reactive forms, and validation — without any backend dependency.

---

## 🛠 Technologies Used

| Technology     | Version    | Purpose                              |
|---------------|------------|--------------------------------------|
| Angular        | 22.x       | SPA framework, routing, forms        |
| TypeScript     | 5.x        | Type-safe application logic          |
| RxJS           | 7.x        | BehaviorSubject for cart state       |
| HTML5          | –          | Semantic page structure              |
| CSS3           | –          | Custom design system, animations     |
| localStorage   | Browser API | Cart & order persistence             |
| Google Fonts   | Inter       | Modern typography                   |
| Material Icons | Google CDN  | UI icons                             |

---

## ✨ Main Features

- 🏠 **Home Page** — Hero banner, featured categories, featured products, why-us section, promo banner
- 🛍️ **Products Page** — Search, category filter (6 categories), sort (price, rating, name), product grid
- 📦 **Product Details** — Full detail view, quantity selector, related products section
- 🛒 **Shopping Cart** — Add/remove/update items, real-time totals, localStorage persistence
- 💳 **Checkout** — Full reactive form with validation (personal info, address, payment method)
- ✅ **Order Confirmation** — Order summary, progress tracker, estimated delivery
- 📋 **Orders History** — All past orders from localStorage, expandable detail view, status badges
- ℹ️ **About Page** — Company stats, mission, values, team section
- 📞 **Contact Page** — Contact info, reactive form with success state
- 📂 **Categories Page** — Browse all categories with product counts
- 📱 **Fully Responsive** — Desktop, tablet, mobile with hamburger nav

---

## 📚 Angular Concepts Demonstrated

| Concept                  | Where Used                                    |
|--------------------------|-----------------------------------------------|
| TypeScript Interfaces    | `Product`, `CartItem`, `Order`, `Customer`, `DeliveryAddress` |
| Components               | 15 components (pages + shared)                |
| Property Binding `[ ]`   | `[product]`, `[disabled]`, `[class]`, `[src]`|
| Event Binding `( )`      | `(click)`, `(input)`, `(change)`, `(submit)` |
| Two-way Binding `[( )]`  | `[(ngModel)]` in search, sort, mobile search  |
| `*ngFor`                 | Product lists, cart items, orders, stars       |
| `*ngIf`                  | Empty states, validation messages, mobile menu|
| `*ngClass` / `[class]`   | Active category, status badges, star classes  |
| Angular Pipes            | `currency`, `date`, `uppercase`, `lowercase`, `slice` |
| Services & DI            | `ProductService`, `CartService`, `OrderService` |
| `BehaviorSubject`        | Real-time cart count in navbar                |
| Angular Router           | 10 routes with `routerLink`, `routerLinkActive` |
| Route Parameters         | `products/:id`, `order-confirmation/:id`      |
| `ActivatedRoute`         | Read URL params in product detail, products page |
| `queryParams`            | Category/search filter via URL params         |
| Reactive Forms           | `FormBuilder`, `FormGroup`, `FormControl`     |
| Validators               | `required`, `email`, `pattern`, `minLength`   |
| Form Validation UX       | `markAllAsTouched()`, inline error messages   |
| `@Input()` / `@Output()` | `ProductCardComponent` ↔ parent              |
| `@HostListener`          | Scroll event in Navbar for glassmorphism      |
| `OnInit` / `OnDestroy`   | Lifecycle hooks across all components         |
| `async` pipe             | Cart observable in cart page                  |

---

## 📁 Project Structure

```
shopease/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   ├── product.model.ts     ← Product interface
│   │   │   │   ├── cart.model.ts        ← CartItem interface
│   │   │   │   └── order.model.ts       ← Order, Customer, DeliveryAddress
│   │   │   └── services/
│   │   │       ├── product.service.ts   ← 24 products, query methods
│   │   │       ├── cart.service.ts      ← BehaviorSubject + localStorage
│   │   │       └── order.service.ts     ← Order CRUD + localStorage
│   │   ├── shared/
│   │   │   ├── navbar/                  ← NavbarComponent
│   │   │   ├── footer/                  ← FooterComponent
│   │   │   └── product-card/            ← ProductCardComponent
│   │   ├── pages/
│   │   │   ├── home/                    ← HomeComponent
│   │   │   ├── products/                ← ProductsComponent
│   │   │   ├── product-detail/          ← ProductDetailComponent
│   │   │   ├── cart/                    ← CartComponent
│   │   │   ├── checkout/                ← CheckoutComponent
│   │   │   ├── order-confirmation/      ← OrderConfirmationComponent
│   │   │   ├── orders/                  ← OrdersComponent
│   │   │   ├── categories/              ← CategoriesComponent
│   │   │   ├── about/                   ← AboutComponent
│   │   │   └── contact/                 ← ContactComponent
│   │   ├── app-module.ts                ← Root NgModule
│   │   ├── app-routing-module.ts        ← All routes
│   │   ├── app.ts                       ← Root component
│   │   └── app.html                     ← Navbar + router-outlet + footer
│   ├── styles.css                       ← Global design tokens
│   └── index.html                       ← Google Fonts, Material Icons
└── README.md
```

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js 18+ installed
- Angular CLI 17+ (auto-used via npx)

### Steps

```bash
# 1. Navigate to the project folder
cd shopease

# 2. Install dependencies (already done)
npm install

# 3. Start the development server
npm run start
# or
npx ng serve

# 4. Open in browser
# http://localhost:4200
```

### Build for Production
```bash
npm run build
# Output in dist/shopease/
```

---

## 📦 Product Categories

| Category      | Products |
|--------------|----------|
| Electronics  | 4        |
| Fashion      | 4        |
| Beauty       | 4        |
| Home & Kitchen | 4      |
| Sports       | 4        |
| Accessories  | 4        |
| **Total**    | **24**   |

---

## 💾 Data Storage

- **Cart**: Stored in `localStorage` key `shopease_cart`
- **Orders**: Stored in `localStorage` key `shopease_orders`
- **Products**: Hardcoded in `ProductService` (no API required)

---

*Created as an academic project for Full Stack Web Application Development course.*
