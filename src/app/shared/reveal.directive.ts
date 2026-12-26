import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appRevealDelay = 0;

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    // Skip on the server, or if the visitor turned motion off
    if (typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.element.style.opacity = '0';

    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      this.observer?.disconnect();
      this.element.style.opacity = '';
      this.element.animate(
        [
          { opacity: 0, transform: 'translateY(48px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        {
          duration: 800,
          delay: this.appRevealDelay,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards'
        }
      );
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}