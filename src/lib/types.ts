export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  brand: string | null;
  image_url: string;
  images: string[] | null;
  sizes: string[] | null;
  details: string[] | null;
  tag: string | null;
  stock: number | null;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  name: string | null;
  rating: number;
  comment: string;
  created_at: string;
  admin_reply: string | null;
  replied_at: string | null;
}

export interface SizeStock {
  size: string;
  stock: number;
}
