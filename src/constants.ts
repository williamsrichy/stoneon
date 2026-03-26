export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  color: string;
  flavors: string[];
  nutrition: {
    calories: number;
    sugar: string;
    sodium: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: 'original',
    name: 'Dr Pepper Original',
    tagline: 'The One You Deserve',
    description: 'The signature taste of 23 flavors blended into one unique, sparkling beverage.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    color: '#711F25',
    flavors: ['Cherry', 'Vanilla', 'Licorice', 'Amaretto', 'Almond', 'Molasses'],
    nutrition: { calories: 150, sugar: '40g', sodium: '55mg' }
  },
  {
    id: 'cherry',
    name: 'Dr Pepper Cherry',
    tagline: 'A Smoother Sip',
    description: 'The classic 23 flavors with an extra kick of smooth cherry flavor.',
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=800',
    color: '#9B1B30',
    flavors: ['Classic 23', 'Wild Cherry'],
    nutrition: { calories: 160, sugar: '42g', sodium: '55mg' }
  },
  {
    id: 'cream-soda',
    name: 'Dr Pepper & Cream Soda',
    tagline: 'A New Classic',
    description: 'The original 23 flavors paired with the smooth, rich taste of cream soda.',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=800',
    color: '#D4AF37',
    flavors: ['Classic 23', 'Vanilla Cream'],
    nutrition: { calories: 150, sugar: '40g', sodium: '55mg' }
  },
  {
    id: 'zero-sugar',
    name: 'Dr Pepper Zero Sugar',
    tagline: 'Zero Sugar, All Flavor',
    description: 'The bold taste of Dr Pepper with zero sugar and zero calories.',
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&q=80&w=800',
    color: '#000000',
    flavors: ['Classic 23'],
    nutrition: { calories: 0, sugar: '0g', sodium: '60mg' }
  }
];
