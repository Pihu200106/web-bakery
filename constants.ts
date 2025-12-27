
import { Category, MenuItem, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Saffron & Pistachio Mousse Cake',
    description: 'A delicate fusion of Kashmiri saffron-infused mousse and toasted Iranian pistachios on a golden sponge.',
    price: '₹2,450',
    category: Category.CAKES,
    image: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Masala Chai Macarons',
    description: 'Our signature shells filled with a rich ganache of premium Assam tea leaves and aromatic warming spices.',
    price: '₹1,200',
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Rose Petal & Almond Croissant',
    description: 'Twice-baked butter croissant filled with frangipane and organic Kannauj rose syrup, topped with slivered almonds.',
    price: '₹450',
    category: Category.PASTRIES,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Cardamom Vanilla Éclair',
    description: 'Choux pastry filled with freshly ground green cardamom custard and finished with a silk gold leaf glaze.',
    price: '₹550',
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Alphonso Mango Silk Tart',
    description: 'Seasonal Ratnagiri Alphonso mangoes atop a buttery shortcrust with a whisper of ginger-lime zest.',
    price: '₹1,850',
    category: Category.CAKES,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Jaggery & Fennel Brioche',
    description: 'Slow-proofed milk bread sweetened with organic palm jaggery and a hint of toasted fennel seeds.',
    price: '₹650',
    category: Category.BREADS,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    name: 'Gulab Jamun Cheesecake',
    description: 'New York style cheesecake with a base of biscoff, topped with artisanal mini gulab jamuns and rose petals.',
    price: '₹2,100',
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    name: 'Filter Coffee Tiramisu',
    description: 'South Indian filter coffee soaked savoiardi layered with mascarpone and a dusting of dark cocoa.',
    price: '₹750',
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '9',
    name: 'Shahi Tukda Mille-Feuille',
    description: 'Crisp layers of puff pastry filled with saffron rabri and topped with gold leaf and edible flowers.',
    price: '₹950',
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800', alt: 'The Sugar Lush Celebration Cake', size: 'large' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&q=80&w=800', alt: 'Artisanal Cupcakes with Cardamom Frosting', size: 'small' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800', alt: 'Wedding Cake with Gold Leaf Detail', size: 'tall' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=800', alt: 'Assorted Macaron Box', size: 'small' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=80&w=800', alt: 'The Baking Studio Atmosphere', size: 'large' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=800', alt: 'Fresh Seasonal Tart', size: 'tall' },
];
