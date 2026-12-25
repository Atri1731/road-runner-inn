import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Rooms } from '../../pages/rooms/rooms';
import { Amenities } from '../../pages/amenities/amenities';
import { Contact } from '../../pages/contact/contact';
import { Attractions } from '../../pages/attractions/attractions';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    Rooms,
    Amenities,
    Attractions,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}