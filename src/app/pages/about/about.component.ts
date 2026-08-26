import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  stats = [
    { value: '50,000+', label: 'Happy Customers' },
    { value: '10,000+', label: 'Products Listed' },
    { value: '500+',    label: 'Trusted Brands' },
    { value: '99.9%',   label: 'Uptime' }
  ];

  team = [
    { name: 'Priya Sharma',  role: 'CEO & Founder',    emoji: '👩‍💼' },
    { name: 'Rahul Mehta',   role: 'CTO',              emoji: '👨‍💻' },
    { name: 'Sneha Patel',   role: 'Head of Design',   emoji: '👩‍🎨' },
    { name: 'Arun Kumar',    role: 'Head of Logistics', emoji: '👨‍🔧' }
  ];

  values = [
    { icon: '🤝', title: 'Customer First', desc: 'Every decision we make puts our customers at the centre.' },
    { icon: '💎', title: 'Quality Always', desc: 'We only list products that meet our strict quality standards.' },
    { icon: '🌱', title: 'Sustainability', desc: 'We are committed to eco-friendly packaging and practices.' },
    { icon: '🔐', title: 'Trust & Safety', desc: 'Secure payments and privacy protection you can count on.' }
  ];
}
