export type CatalogCategory = 'todos' | 'alquiler' | 'venta' | 'informal';

export type AvailabilityMode = 'Alquiler' | 'Venta' | 'Alquiler & Venta' | 'Venta Exclusiva';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface CatalogItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: ('alquiler' | 'venta' | 'informal')[];
  line: 'Sastrería Formal' | 'Etiqueta' | 'Indumentaria Informal';
  availability: AvailabilityMode;
  image: string;
  secondaryImage?: string;
  imagePosition?: string;
  fabric: string;
  fit: string;
  sizes: string[];
  colors: ColorSwatch[];
  description: string;
  highlights: string[];
  occasions: string[];
  badge?: string;
}

export interface OccasionGuide {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  recommendation: string;
  palette: ColorSwatch[];
  leadTime: string;
  includes: string[];
  image: string;
  imagePosition?: string;
}
