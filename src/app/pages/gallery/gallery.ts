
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
      image: '/images/amenities-pool.webp',
      title: 'Outdoor Swimming Pool',
      category: 'Hotel'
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
  image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/533541494.jpg?k=3ed281691b5cb0d2089144d150798208dabcbe66d6ad0b327ed479e880e62d34&o=',
  title: 'Hotel Interior',
  category: 'Rooms'
},
{
  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzhsaa3o7lrqAqvpAxP59oHU6pW5geNo0Md8Eny00UlQ&s',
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
