export interface RatingScores {
  soup: number;       // 汤底 0-10
  meat: number;       // 肉质 0-10
  skin: number;       // 皮感 0-10
  dip: number;        // 蘸水 0-10
  experience: number; // 综合体验 0-10
}

/** 0-100 客观五维口味指数 */
export interface ObjectiveIndices {
  spicy: number;   // 辣度 0-100
  sweet: number;   // 甜度 0-100
  sour: number;    // 酸度 0-100
  bitter: number;  // 苦度 0-100
  salty: number;   // 咸度 0-100
}

export interface Restaurant {
  id: string;
  name: string;
  province: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  scores: RatingScores;
  objective: ObjectiveIndices;
  description: string;
  specialDishes: string[];
  priceRange: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export const DIMENSION_LABELS: Record<keyof RatingScores, string> = {
  soup: '汤底',
  meat: '肉质',
  skin: '皮感',
  dip: '蘸水',
  experience: '综合体验',
};

export const DIMENSION_COLORS: Record<keyof RatingScores, string> = {
  soup: '#34c759',
  meat: '#0071e3',
  skin: '#ff9500',
  dip: '#ff3b30',
  experience: '#af52de',
};

/** 五维口味标签 */
export const TASTE_LABELS: Record<keyof ObjectiveIndices, string> = {
  spicy: '辣', sweet: '甜', sour: '酸', bitter: '苦', salty: '咸',
};

export const TASTE_COLORS: Record<keyof ObjectiveIndices, string> = {
  spicy: '#ff3b30', sweet: '#ff9500', sour: '#34c759', bitter: '#8e5a2c', salty: '#0071e3',
};
