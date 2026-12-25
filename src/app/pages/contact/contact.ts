import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  scrollToContact(): void {
    document.getElementById('contact-details')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  name = '';
  email = '';
  phone = '';
  message = '';

  submitForm(): void {
    const subject = encodeURIComponent(
      `Website enquiry from ${this.name}`
    );

    const body = encodeURIComponent(
      `Name: ${this.name}\n` +
      `Email: ${this.email}\n` +
      `Phone: ${this.phone}\n\n` +
      `Message:\n${this.message}`
    );

    window.location.href =
      `mailto:info@ftdavisinn.com?subject=${subject}&body=${body}`;
  }
}