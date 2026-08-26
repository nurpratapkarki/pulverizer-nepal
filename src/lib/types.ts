// Shared domain types. These mirror the shape of a Django REST Framework
// serializer response so the mock API in `src/lib/api.ts` can be swapped for
// real `fetch` calls without touching any component.

export interface Category {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  hp_range: string;
  image: string;
  product_count: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductSpecGroups {
  power: ProductSpecification[];
  build: ProductSpecification[];
  dimensions: ProductSpecification[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  model: string;
  category: string; // category slug
  category_name: string;
  hp: string;
  capacity: string;
  short_description: string;
  description: string;
  images: string[];
  video_url: string | null;
  specifications: ProductSpecGroups;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  cover_image: string;
  author: string;
  published_at: string; // ISO date
  read_time: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  location: string;
  rating: number;
  quote: string;
  photo: string | null;
}
