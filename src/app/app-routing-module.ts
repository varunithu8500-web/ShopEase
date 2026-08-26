import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderConfirmationComponent } from './pages/order-confirmation/order-confirmation.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CategoriesComponent } from './pages/categories/categories.component';

const routes: Routes = [
  { path: '',                          component: HomeComponent },
  { path: 'products',                  component: ProductsComponent },
  { path: 'products/:id',              component: ProductDetailComponent },
  { path: 'categories',                component: CategoriesComponent },
  { path: 'cart',                      component: CartComponent },
  { path: 'checkout',                  component: CheckoutComponent },
  { path: 'order-confirmation/:id',    component: OrderConfirmationComponent },
  { path: 'orders',                    component: OrdersComponent },
  { path: 'about',                     component: AboutComponent },
  { path: 'contact',                   component: ContactComponent },
  { path: '**',                        redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
