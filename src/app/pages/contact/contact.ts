import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  name = '';
  email = '';
  phone = '';
  message = '';
  sent = false;

  scrollToContact(): void {
    document.getElementById('contact-details')?.scrollIntoView({ behavior: 'smooth' });
  }

  submitForm(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      const first = Object.keys(form.controls).find(key => form.controls[key].invalid);
      if (first) document.getElementById(first)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Website enquiry from ${this.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${this.name.trim()}\nEmail: ${this.email.trim()}\n` +
      `Phone: ${this.phone.trim()}\n\nMessage:\n${this.message.trim()}`
    );

    this.sent = true;
    window.location.href = `mailto:info@ftdavisinn.com?subject=${subject}&body=${body}`;
  }
}