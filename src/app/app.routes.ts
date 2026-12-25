import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { About } from './pages/about/about';
import { Amenities } from './pages/amenities/amenities';
import { Contact } from './pages/contact/contact';
import { Gallery } from './pages/gallery/gallery';
import { Rooms } from './pages/rooms/rooms';
import { Attractions } from './pages/attractions/attractions';
import { RoomDetails } from './pages/room-details/room-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'rooms', component: Rooms },
  { path: 'amenities', component: Amenities },
  { path: 'gallery', component: Gallery },
  { path: 'contact', component: Contact },
  { path: 'attractions', component: Attractions },
{ path: 'rooms/:type', component: RoomDetails },
  { path: '**', redirectTo: '' }
];