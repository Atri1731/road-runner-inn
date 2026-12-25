// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-attractions',
//   standalone: true,
//   templateUrl: './attractions.html',
//   styleUrl: './attractions.scss'
// })
// export class Attractions {}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-attractions',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './attractions.html',
  styleUrl: './attractions.scss'
})
export class Attractions {}