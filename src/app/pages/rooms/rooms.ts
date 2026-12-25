import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [RouterLink,RevealDirective],
  templateUrl: './rooms.html',
  styleUrl: './rooms.scss',
})
export class Rooms {}