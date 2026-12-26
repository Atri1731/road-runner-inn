
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

interface GalleryPhoto {
  image: string;
  title: string;
  category: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
  imports: [RouterLink, RevealDirective],
})
export class Gallery {
  scrollToGallery(): void {
  document.getElementById('gallery-collection')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}
  selectedCategory = 'All';
  selectedPhoto: GalleryPhoto | null = null;

  categories = ['All', 'Rooms', 'Hotel', 'Breakfast', 'RV Park'];

  photos: GalleryPhoto[] = [
    {
      image: '/images/room-2.webp',
      title: 'Comfortable Guest Room',
      category: 'Rooms'
    },
    {
      image: '/images/hotel-about.webp',
      title: 'Welcome to Road Runner Inn',
      category: 'Hotel'
    },
    {
      image: '/images/amenities-breakfast.webp',
      title: 'Start Your Day with Breakfast',
      category: 'Breakfast'
    },
 
    {
      image: '/images/amenities-services.webp',
      title: 'Guest Services',
      category: 'Hotel'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-3-1.webp',
      title: 'RV Park – Spacious Sites',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-4-1.webp',
      title: 'RV Park – Mountain Views',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-5.webp',
      title: 'RV Park – Back-In Sites',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-2-1.webp',
      title: 'RV Park – Outdoor Spaces',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-7.webp',
      title: 'RV Park – Guest Facilities',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-1-1.webp',
      title: 'RV Park – Pull-Through Sites',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-6.webp',
      title: 'RV Park – Property View',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-8.webp',
      title: 'RV Park – Outdoor Area',
      category: 'RV Park'
    },
    {
      image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/RV-Park-9.webp',
      title: 'RV Park – Around the Property',
      category: 'RV Park'
    },
{
  image: 'https://ftdavisinn.com/wp-content/uploads/2025/08/PHOTO-2025-08-01-22-27-12.jpg',
  title: 'Guest Room',
  category: 'Rooms'
},

{
  image: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4e1Vc4-nyMO5jF0jSVi5x96hrhv1TY4o39sRrGy5myJWeTDcyoxCsSCxFX3K-Nyh0ypMoJ7tMJIgDapqpnDcBg79NQiWi2DrvkLzTeCNjrUeCvTCPKCdvw_YcIqlhlB6iAEo0=w253-h168-k-no',
  title: 'Hotel Interior',
  category: 'Rooms'
},


{
  image: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6pVQvmKDc3zSVAybY99TK7HHxgxbSyacrZTSX1E4A6_HLKjAb844wsm3XMKQ7MlzgJmP6qhboK7ITXPhjNy1rbjmUtD9DcfMmMabQSYV8gT45WPj4u2Q2QvkfzIndhqWEKErI=w253-h168-k-no',
  title: 'Hotel Photo',
  category: 'Hotel'
},
  ];

  get filteredPhotos(): GalleryPhoto[] {
    if (this.selectedCategory === 'All') {
      return this.photos;
    }

    return this.photos.filter(
      photo => photo.category === this.selectedCategory
    );
  }

  filterPhotos(category: string): void {
    this.selectedCategory = category;
  }

  openPhoto(photo: GalleryPhoto): void {
    this.selectedPhoto = photo;
  }

  closePhoto(): void {
    this.selectedPhoto = null;
  }
}
