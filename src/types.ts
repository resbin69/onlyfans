export interface Brand {
  id: number;
  name: string;
  logo: string;
  description: string;
}

export interface Review {
  id: number;
  fan_id: number;
  user_name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Fan {
  id: number;
  name: string;
  brand_id: number;
  brand_name: string;
  brand_logo: string;
  type: 'ceiling' | 'table' | 'wall';
  price: number;
  airflow: number;
  power: number;
  blade_size: number;
  motor_type: string;
  rating: number;
  description: string;
  image_url: string;
  amazon_link: string;
  flipkart_link: string;
  pros: string; // JSON string
  cons: string; // JSON string
  reviews?: Review[];
}
