
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface PriceItem {
  category: string;
  items: {
    name: string;
    price: string;
  }[];
}

export type Page = 'home' | 'about' | 'services' | 'prices' | 'booking' | 'contact';

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  message: string;
}
