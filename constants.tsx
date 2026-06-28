
import { Product } from './types';

export const PRODUCTS: Product[] = [
  // HARDWARE - SURVEILLANCE
  {
    id: 'p1',
    brand: 'Hikvision',
    name: 'DS-2CD2021G1-I 2MP Fixed Bullet IP Camera',
    description: '1/2.7" Progressive Scan CMOS; H.265+/H.265/H.264+/H.264; 30fps(1920x1080); 2.8/4/6mm fixed lens.',
    price: 4250,
    category: 'CCTV',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    reviewsCount: 342
  },
  {
    id: 'p2',
    brand: 'CP Plus',
    name: 'CP-UVR-0401E1-CS 4 Ch. 1080P Lite DVR',
    description: 'Support H.265/H.264 dual codec decoding; Support 1 SATA HDD up to 6TB, 2 USB2.0.',
    price: 3800,
    category: 'DVR/NVR',
    image: 'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&q=80&w=500',
    rating: 4.5,
    reviewsCount: 156
  },
  {
    id: 'p6',
    brand: 'Dahua',
    name: 'NVR4108HS-4KS2 8 Channel 4K NVR',
    description: 'Smart H.265+/H.265; Max 80Mbps Incoming Bandwidth; Up to 8MP Resolution playback.',
    price: 11500,
    category: 'DVR/NVR',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=500',
    rating: 4.6,
    reviewsCount: 74
  },
  {
    id: 'p8',
    brand: 'Dahua',
    name: 'HAC-HFW1200T 2MP HDCVI IR Bullet Camera',
    description: 'Max 30fps@1080P; HD and SD output switchable; 3.6mm fixed lens; IP67, DC12V.',
    price: 1950,
    category: 'CCTV',
    image: 'https://images.unsplash.com/photo-1524143813130-977742d4f808?auto=format&fit=crop&q=80&w=500',
    rating: 4.4,
    reviewsCount: 201
  },

  // HARDWARE - SAFETY
  {
    id: 'p3',
    brand: 'Apollo',
    name: 'Series 65 Optical Smoke Detector with Base',
    description: 'Responds well to slow-burning, smouldering fires. Wide operating voltage of 9-33V DC.',
    price: 1850,
    category: 'Fire Alarm',
    image: 'https://images.unsplash.com/photo-1593010214984-7e5d878788ea?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviewsCount: 88
  },
  {
    id: 'p4',
    brand: 'Hikvision',
    name: 'DS-KIS202 Analog Video Door Phone Kit',
    description: '7-inch colorful TFT LCD; One-touch calling; Hands-free video intercom.',
    price: 7200,
    category: 'Video Door Phone',
    image: 'https://images.unsplash.com/photo-1563161402-8b1102c8e6c5?auto=format&fit=crop&q=80&w=500',
    rating: 4.7,
    reviewsCount: 112
  },
  {
    id: 'p7',
    brand: 'ZKTeco',
    name: 'uFace800 Multi-Biometric Attendance',
    description: 'Face, Fingerprint, and Palm Recognition. Capacity: 3000 faces, 4000 fingerprints.',
    price: 15800,
    category: 'Biometrics',
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    reviewsCount: 92
  },

  // SERVICES - INSTALLATION & MMC
  {
    id: 's1',
    brand: 'AMP',
    name: 'Essential 4-Camera Installation Pack',
    description: 'Basic installation for small homes. Includes 90m Cat6 cabling, PVC pipes, and app configuration.',
    price: 4999,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=500',
    rating: 5.0,
    reviewsCount: 450,
    isService: true
  },
  {
    id: 's2',
    brand: 'AMP',
    name: 'Business 8-Camera Installation Pack',
    description: 'Commercial grade setup with cable management, NVR rack mounting, and multi-user mobile access.',
    price: 8999,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviewsCount: 215,
    isService: true
  },
  {
    id: 's3',
    brand: 'AMP',
    name: 'Monthly Maintenance Contract (MMC) - Basic',
    description: 'Includes 1 periodic visit per month, camera cleaning, system health check, and priority 13x7 support.',
    price: 3500,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    reviewsCount: 124,
    isService: true
  },
  {
    id: 's4',
    brand: 'AMP',
    name: 'Comprehensive MMC (Parts + Labour)',
    description: 'Full peace of mind. Includes monthly maintenance, replacement of faulty connectors, power supplies, and cabling if damaged.',
    price: 7500,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=500',
    rating: 5.0,
    reviewsCount: 89,
    isService: true
  },
  {
    id: 's5',
    brand: 'AMP',
    name: 'Commercial Site Security Audit & Design',
    description: 'Detailed floor-plan mapping and security vulnerability assessment by our senior engineers.',
    price: 2500,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    reviewsCount: 62,
    isService: true
  },
  {
    id: 's6',
    brand: 'AMP',
    name: 'Biometric & Attendance Setup Service',
    description: 'Integration of biometric devices with HR payroll software and cloud reporting setup.',
    price: 3999,
    category: 'Installation',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=500',
    rating: 4.7,
    reviewsCount: 41,
    isService: true
  }
];

export const TEAM_EXPERTS = [
  { name: 'Rajesh Varma', role: 'Senior ELV Architect', exp: '15 Years' },
  { name: 'S संदीप Reddy', role: 'Project Manager', exp: '12 Years' },
  { name: 'Kiran Kumar', role: 'Technical Support Lead', exp: '10 Years' }
];

export const CONTACT_INFO = {
  phone: '9121999300',
  email: 'ampserviceshyd@gmail.com',
  name: 'AMP Technologies Store',
  availability: '13x7 Expert Support (8 AM - 9 PM)',
  experience: '15 Years of Engineering Excellence'
};
