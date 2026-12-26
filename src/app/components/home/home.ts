import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Contact } from '../../pages/contact/contact';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Contact, RevealDirective],
  templateUrl: './home.html',
  styleUrls: ['./home.scss', './home-sections.scss'],
})
export class Home {
  readonly bookingUrl =
    'https://booking.hotelkeyapp.com/?#/booking/select-rooms?pc=0222&property_id=1267f346-d09e-41d5-8652-9206925123fb&url=https%3A%2F%2Fftdavisinn.com';

  readonly slides = [
    {
      image: '/images/hotel-hero.webp',
      tag: 'WELCOME TO ROAD RUNNER INN & SUITES',
      title: 'Your Comfortable Stay',
      accent: 'Begins Here.',
      text: 'Experience comfort, convenience and warm hospitality in Fort Davis.'
    },
    {
      image: '/images/hotel-about.webp',
      tag: 'FORT DAVIS, TEXAS',
      title: 'Comfort Meets',
      accent: 'West Texas Charm.',
      text: 'A relaxing base for cycling, hiking and exploring the Davis Mountains.'
    },
    {
      image: '/images/amenities-breakfast.webp',
      tag: 'HOTEL AMENITIES',
      title: 'Rest Easy,',
      accent: 'Start Fresh.',
      text: 'Breakfast, free Wi-Fi and free parking.'
    }
  ];

  readonly highlights = [
    { label: 'Breakfast', icon: 'M6 3v6a2 2 0 0 0 4 0V3M8 3v18M18 21V3c-3 1-4 5-4 9h4' },
    { label: 'Free Wi-Fi', icon: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01' },
    { label: 'Free Parking', icon: 'M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM9 17V7h4a3 3 0 0 1 0 6H9' },
    { label: 'Pets on Request', icon: 'M3 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM7 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM13 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM17 11a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM7 18c0-3 2.5-6 5-6s5 3 5 6c0 3-3 2-5 2s-5 1-5-2z' },
    { label: '24-Hour Front Desk', icon: 'M4 18h16M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4M3 21h18' },
    { label: 'Non-Smoking Rooms', icon: 'M3 15h13v3H3zM19 15v3M21 15v3M17 8c3 1 4 2 4 4M4 4l16 16' }
  ];

  readonly reasons = [
    { title: 'In-Room Comfort', text: 'Air conditioning, heating and a refrigerator.' },
    { title: 'Private Bathroom', text: 'With a bath or shower and a hairdryer.' },
    { title: 'Stay Entertained', text: 'Flat-screen TV with cable channels.' },
    { title: 'Get Outdoors', text: 'Cycling and hiking in the Davis Mountains area.' }
  ];

  readonly rooms = [
    {
      name: 'Queen Room', price: 82, path: '/rooms/standard', image: '/images/room-1.webp',
      text: 'A comfortable room with air conditioning and heating.',
      features: ['1 Queen Bed', 'Private Bathroom', 'Refrigerator', 'Flat-screen Cable TV']
    },
    {
      name: 'Two Queen Beds', price: 94, path: '/rooms/double-queen', image: '/images/room-2.webp',
      text: 'Room for family and friends, with two queen beds.',
      features: ['2 Queen Beds', 'Private Bathroom', 'Refrigerator', 'Flat-screen Cable TV']
    },
    {
      name: 'King Room', price: 94, path: '/rooms/king', image: '/images/room-3.webp',
      text: 'Unwind with a king bed after a day of exploring.',
      features: ['1 King Bed', 'Private Bathroom', 'Refrigerator', 'Flat-screen Cable TV']
    }
  ];

  readonly extras = [
    'Vending Machine (Drinks)', 'Laundry (extra charge)', 'Fax & Photocopying (extra charge)',
    'Cycling & Hiking', '24-Hour Front Desk', 'English, Spanish & Hindi spoken'
  ];

  readonly gallery = [
    '/images/hotel-about.webp', '/images/amenities-room.webp',
    '/images/amenities-breakfast.webp', '/images/room-2.webp'
  ];

  readonly access = [
    'Wheelchair Access', 'Accessible Rooms', 'Hearing Accessibility',
    'Accessible Ramps', 'Accessible Tub'
  ];

  readonly places = [
    { name: 'Fort Davis National Historic Site', type: 'HISTORY & HERITAGE', image: '/images/attraction-fort-davis.webp' },
    { name: 'Davis Mountains State Park', type: 'NATURE & ADVENTURE', image: '/images/attraction-davis-mountains.webp' },
    { name: 'McDonald Observatory', type: 'STARS & ASTRONOMY', image: '/images/attraction-observatory.webp' },
    { name: 'Chihuahuan Desert Nature Center', type: 'DESERT & WILDLIFE', image: '/images/attraction-desert-center.webp' }
  ];

  readonly email = 'info@ftdavisinn.com';
  readonly phone = '+1 (432) 426-2112';
  readonly address = '2201 TX-17, Fort Davis, TX 79734';

  readonly stayInfo = [
    { label: 'Check-in', value: 'From 2:00 PM' },
    { label: 'Check-out', value: 'Until 11:00 AM' },
    { label: 'Front desk', value: 'Open 24 hours' },
    { label: 'Parking', value: 'Free, no reservation needed' },
    { label: 'Pets', value: 'On request, charges may apply' },
    { label: 'Age', value: 'No check-in age requirement' },
    { label: 'Children', value: 'All ages welcome; 13+ charged as adults' },
    { label: 'Cribs & extra beds', value: 'Not available' },
    { label: 'Cancellation', value: 'Varies by room and rate' }
  ];

  readonly rvFeatures = [
    'Pull-through & back-in sites', 'Water, sewer & electric hookups', 'Free Wi-Fi',
    'On-site laundry', 'Restrooms with hot showers', 'Picnic tables & shade', 'Pet-friendly spaces'
  ];

  /* Time each slide stays on screen, in milliseconds (5000 = 5 seconds) */
  readonly slideDuration = 4000;

  readonly current = signal(0);
  readonly paused = signal(false);
  private touchX = 0;
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    afterNextRender(() => this.play());
    inject(DestroyRef).onDestroy(() => this.stopTimer());
  }

  directions(place: string): string {
    return 'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent(`${place}, Fort Davis, TX`);
  }

  show(index: number): void {
    this.current.set((index + this.slides.length) % this.slides.length);
  }

  /* arrows, dots and swipes: change slide and restart the timer */
  go(index: number): void {
    this.show(index);
    if (!this.paused()) this.play();
  }

  touchStart(event: TouchEvent): void {
    this.touchX = event.changedTouches[0].clientX;
  }

  touchEnd(event: TouchEvent): void {
    const distance = event.changedTouches[0].clientX - this.touchX;
    if (Math.abs(distance) > 50) this.go(this.current() + (distance < 0 ? 1 : -1));
  }

  play(): void {
    this.stopTimer();
    this.paused.set(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = setInterval(() => this.show(this.current() + 1), this.slideDuration);
  }

  pause(): void {
    this.stopTimer();
    this.paused.set(true);
  }

  private stopTimer(): void {
    clearInterval(this.timer);
  }
}