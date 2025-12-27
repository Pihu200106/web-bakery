
export enum Category {
  PASTRIES = 'Pastries',
  BREADS = 'Breads',
  CAKES = 'Cakes',
  DESSERTS = 'Desserts'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: Category;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  size: 'small' | 'large' | 'tall';
}
