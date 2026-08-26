import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  submitting = false;

  contactInfo = [
    { icon: '📍', label: 'Address',  value: '123 MG Road, Bangalore, Karnataka 560001' },
    { icon: '📧', label: 'Email',    value: 'support@shopease.in' },
    { icon: '📞', label: 'Phone',    value: '+91 98765 43210' },
    { icon: '🕐', label: 'Business Hours', value: 'Mon–Sat: 9 AM – 6 PM IST' }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name:    ['', [Validators.required, Validators.minLength(2)]],
      email:   ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  isInvalid(field: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  getError(field: string): string {
    const ctrl = this.contactForm.get(field);
    if (!ctrl?.errors) return '';
    if (ctrl.errors['required']) return 'This field is required.';
    if (ctrl.errors['email']) return 'Enter a valid email address.';
    if (ctrl.errors['minlength']) return `Minimum ${ctrl.errors['minlength'].requiredLength} characters required.`;
    return 'Invalid value.';
  }

  onSubmit(): void {
    if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
    this.submitting = true;
    setTimeout(() => { this.submitting = false; this.submitted = true; }, 1000);
  }

  resetForm(): void {
    this.submitted = false;
    this.contactForm.reset();
  }
}
