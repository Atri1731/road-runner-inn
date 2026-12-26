import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

/* Keep in sync with the breakpoint in header.scss */
const DESKTOP_MIN_WIDTH = 1101;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  private readonly document = inject(DOCUMENT);

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/rooms', label: 'Rooms & Suites' },
    { path: '/amenities', label: 'Amenities' },
    { path: '/attractions', label: 'Attractions' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' }
  ];

  constructor() {
    // Close the menu on any navigation, including the browser back button
    inject(Router).events
      .pipe(
        filter(event => event instanceof NavigationStart),
        takeUntilDestroyed()
      )
      .subscribe(() => this.closeMenu());

    // Correct state if the page loads already scrolled (browser only, SSR safe)
    afterNextRender(() => this.onWindowScroll());

    inject(DestroyRef).onDestroy(() => this.closeMenu());
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.scrolled.set(window.scrollY > 30);
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth >= DESKTOP_MIN_WIDTH) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
  }

  toggleMenu() {
    this.setMenu(!this.menuOpen());
  }

  closeMenu() {
    if (this.menuOpen()) {
      this.setMenu(false);
    }
  }

  private setMenu(open: boolean) {
    this.menuOpen.set(open);
    // Stop the page scrolling behind the open menu
    this.document.body.style.overflow = open ? 'hidden' : '';
  }
}