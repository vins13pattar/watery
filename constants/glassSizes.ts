export interface GlassSize {
  id: string;
  name: string;
  amountMl: number;
  icon?: string;
}

export const GLASS_SIZES: GlassSize[] = [
  { id: 'small', name: 'Small', amountMl: 250 },
  { id: 'medium', name: 'Medium', amountMl: 500 },
  { id: 'large', name: 'Large', amountMl: 750 },
  { id: 'bottle', name: 'Bottle', amountMl: 1000 },
];

export const DEFAULT_GLASS_SIZE = GLASS_SIZES[1]; // Medium

