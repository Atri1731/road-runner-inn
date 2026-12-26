import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';

interface Room {
  name: string;
  subtitle: string;
  price: number;
  description: string;
  images: string[];
  bed: string;
  bathroom: string;
  occupancy: string;
  highlights: string[];
}

@Component({
  selector: 'app-room-details',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './room-details.html',
  styleUrl: './room-details.scss',
})
export class RoomDetails {
  room!: Room;
  selectedImage = '';

  private rooms: Record<string, Room> = {
    standard: {
      name: 'Queen Room',
      price: 82,
      subtitle: 'A comfortable space to relax and recharge.',
      description:
        'Enjoy a welcoming and relaxing stay in our Queen Room. Designed for comfort and convenience, it offers a peaceful place to unwind after exploring Fort Davis.',
images: [
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/883494322.jpg?k=a028d627c5017939f7258688c6194277aa7dc3484a9a97fbfb6875ceacc30b22&o=',
 
 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/533541494.jpg?k=3ed281691b5cb0d2089144d150798208dabcbe66d6ad0b327ed479e880e62d34&o=',

  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/30633146.jpg?k=3afa1c17590f51d1b6cd2b78e040b779a62179def718916c4e75c416f7c3427f&o=',
  
  // 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/406248348.jpg?k=c52b4936cc5761d0ca6c07d035bef6f6075ea238b53ec91ba320fb380b5acae9&o='
],
      bed: 'One queen bed',
      bathroom: 'Private bathroom',
      occupancy: 'Contact the hotel',
      highlights: [
        'One queen bed',
        'Private bathroom',
        'Air conditioning and heating',
        'Refrigerator',
        'Flat-screen cable TV'
      ]
    },

    'double-queen': {
      name: 'Queen Room with Two Queen Beds',
      price: 94,
      subtitle: 'Extra space for family and friends.',
      description:
        'Make yourself at home in our Queen Room with Two Queen Beds. With two queen beds it is a welcoming choice for families and friends travelling together.',
  images: [
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/116079035.jpg?k=ec2b3e39e46264008f90062859995064117ce00772416e5577a1ca3c772206d5&o=',
 
  'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/21/ff/91/94/fort-davis-inn-and-rv.jpg?w=1200&h=1200&s=1',
 
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/406247663.jpg?k=e0c2f714b2d4c43644d08351a57b2295570f028381885b9d77285e76cd30950b&o=',
  // 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/883494325.jpg?k=7123392634a0e4df65b4b062b5d01e8e70963df408512820c1fc6d73f6025fc3&o='
],
      bed: 'Two queen beds',
      bathroom: 'Private bathroom',
      occupancy: 'Contact the hotel',
      highlights: [
        'Two queen beds',
        'Private bathroom',
        'Air conditioning and heating',
        'Refrigerator',
        'Flat-screen cable TV'
      ]
    },

    king: {
      name: 'King Room',
      price: 94,
      subtitle: 'Relax in your own comfortable space.',
      description:
        'Enjoy a relaxing stay in our King Room. Its comfortable sleeping arrangement and welcoming atmosphere make it a great place to rest during your Fort Davis visit.',
images: [
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/883494322.jpg?k=a028d627c5017939f7258688c6194277aa7dc3484a9a97fbfb6875ceacc30b22&o=',
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/406247676.jpg?k=d8795f4402ffe3e033c14ee3d6398db8b1547ea1e5345a71adc47af921742f58&o=',
  'https://cf.bstatic.com/xdata/images/hotel/max1024x768/116079028.jpg?k=8bb529622a835bcc9a0f49d0baa4ee41bc2c07e951a25fbdae308b17241aaafd&o='
],
      bed: 'King size bed',
      bathroom: 'Private bathroom',
      occupancy: 'Contact the hotel',
      highlights: [
        'King size bed',
        'Private bathroom',
        'Air conditioning and heating',
        'Refrigerator',
        'Flat-screen cable TV'
      ]
    }
  };

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe(params => {
      const roomType = params.get('type') || 'standard';

      this.room = this.rooms[roomType] || this.rooms['standard'];
      this.selectedImage = this.room.images[0];
    });
  }

  changeImage(image: string): void {
    this.selectedImage = image;
  }
}