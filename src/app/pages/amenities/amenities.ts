
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-amenities',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './amenities.html',
  styleUrl: './amenities.scss',
})
export class Amenities {}
