import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Order } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.css']
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | undefined;

  progressSteps = [
    { label: 'Order Placed', icon: '✅', done: true },
    { label: 'Processing',   icon: '⚙️', done: false },
    { label: 'Shipped',      icon: '🚚', done: false },
    { label: 'Delivered',    icon: '🎁', done: false }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.order = this.orderService.getOrderById(id);
    if (!this.order) { this.router.navigate(['/']); }
  }
}
