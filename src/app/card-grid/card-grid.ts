import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Product {
  id: string;
  image: string;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  views: number;
  postedAgo: string;
  category: string;
  badges?: string[];
}

@Component({
  selector: 'app-card-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-grid.html',
  styleUrls: ['./card-grid.css']
})
export class CardGrid {
  products: Product[] = [
    {
      id: '1',
      image: 'assets/images/products/iphone-13-pro.png',
      title: 'iPhone 13 Pro 128GB',
      price: 280000,
      rating: 4.5,
      reviewCount: 23,
      views: 67,
      postedAgo: 'Yesterday',
      category: 'Electronics',
      badges: ['Featured', 'like-new']
    },
    {
      id: '2',
      image: 'assets/images/products/canon-eos-m50.png',
      title: 'Canon EOS M50 Camera',
      price: 120000,
      originalPrice: 150000,
      rating: 4.5,
      reviewCount: 23,
      views: 56,
      postedAgo: 'Yesterday',
      category: 'Electronics',
      badges: ['Featured', '-20%', 'like-new']
    },
    {
      id: '3',
      image: 'assets/images/products/macbook-pro.png',
      title: 'MacBook Pro 13" M1 2020',
      price: 450000,
      originalPrice: 550000,
      rating: 4.5,
      reviewCount: 23,
      views: 45,
      postedAgo: '2 days ago',
      category: 'Electronics',
      badges: ['Featured', '-18%', 'like-new']
    },
    {
      id: '4',
      image: 'assets/images/products/wireless-mouse.png',
      title: 'Wireless Mouse & Keyboard',
      price: 5500,
      originalPrice: 8000,
      rating: 4.5,
      reviewCount: 23,
      views: 42,
      postedAgo: '5 days ago',
      category: 'Electronics',
      badges: ['-31%', 'good']
    },
    {
      id: '5',
      image: 'assets/images/products/gaming-headset.png',
      title: 'Gaming Headset RGB',
      price: 12000,
      originalPrice: 18000,
      rating: 4.5,
      reviewCount: 23,
      views: 38,
      postedAgo: '3 days ago',
      category: 'Electronics',
      badges: ['-33%', 'like-new']
    },
    {
      id: '6',
      image: 'assets/images/products/nike-air-force-1.png',
      title: 'Nike Air Force 1 White',
      price: 15000,
      originalPrice: 22000,
      rating: 4.5,
      reviewCount: 23,
      views: 34,
      postedAgo: '3 days ago',
      category: 'Fashion & Accessories',
      badges: ['-32%', 'like-new']
    }
  ];

  isDiscountBadge(badge: string): boolean {
    return badge.startsWith('-') && badge.endsWith('%');
  }

  formatPrice(value: number): string {
    return value.toLocaleString('en-US');
  }
}
