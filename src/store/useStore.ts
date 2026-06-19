import { create } from 'zustand';
import type { Restaurant } from '@/data/types';

const SEED: Restaurant[] = [
  {
    id: 'r001', name: '乾州狗肉馆', province: '广西', city: '玉林',
    address: '玉州区教育中路88号', lat: 22.636, lng: 110.165,
    scores: { soup: 8.5, meat: 9.0, skin: 8.5, dip: 9.0, experience: 8.0 },
    objective: { spicy: 45, sweet: 20, sour: 15, bitter: 8, salty: 55 },
    description: '玉林老字号，柴火铁锅慢炖六小时，皮脆肉酥，汤色奶白',
    specialDishes: ['脆皮狗肉', '狗肉粉', '干锅狗杂'],
    priceRange: '¥60-100/人', image: '',
    createdAt: '2025-01-15T08:00:00Z', updatedAt: '2025-01-15T08:00:00Z',
  },
  {
    id: 'r002', name: '延吉金达莱狗肉城', province: '吉林', city: '延边',
    address: '延吉市公园路120号', lat: 42.908, lng: 129.509,
    scores: { soup: 9.0, meat: 8.5, skin: 8.0, dip: 9.0, experience: 8.5 },
    objective: { spicy: 35, sweet: 25, sour: 10, bitter: 5, salty: 50 },
    description: '朝鲜族传统补身汤馆，带皮白煮蘸盐，清汤配酱蟹',
    specialDishes: ['补身汤', '白切狗肉', '狗肉酱汤', '辣焖狗排'],
    priceRange: '¥80-150/人', image: '',
    createdAt: '2024-11-20T06:30:00Z', updatedAt: '2025-02-10T09:00:00Z',
  },
  {
    id: 'r003', name: '花江狗肉老铺', province: '贵州', city: '花江镇',
    address: '安顺市关岭县花江镇老街56号', lat: 25.927, lng: 105.612,
    scores: { soup: 8.0, meat: 9.5, skin: 7.5, dip: 9.5, experience: 7.0 },
    objective: { spicy: 55, sweet: 10, sour: 25, bitter: 10, salty: 60 },
    description: '狗肉之乡本店，蘸水是灵魂——糊辣椒+折耳根+木姜子油',
    specialDishes: ['花江狗肉', '蘸水狗肉', '狗肉凉片', '狗肉汤锅'],
    priceRange: '¥50-80/人', image: '',
    createdAt: '2025-02-01T07:00:00Z', updatedAt: '2025-02-01T07:00:00Z',
  },
  {
    id: 'r004', name: '沛公狗肉坊', province: '江苏', city: '徐州',
    address: '沛县汉城南路33号', lat: 34.734, lng: 116.934,
    scores: { soup: 8.0, meat: 8.5, skin: 9.0, dip: 8.0, experience: 8.0 },
    objective: { spicy: 30, sweet: 15, sour: 12, bitter: 6, salty: 52 },
    description: '「沛公狗肉」源自汉高祖刘邦，红烧狗肉配甲鱼同炖，千年传承',
    specialDishes: ['沛公狗肉', '红烧狗排', '狗肉冻', '龟汁狗肉'],
    priceRange: '¥70-120/人', image: '',
    createdAt: '2024-09-10T05:00:00Z', updatedAt: '2025-03-15T08:30:00Z',
  },
  {
    id: 'r005', name: '雷州白切狗肉店', province: '广东', city: '湛江',
    address: '雷州市西湖大道77号', lat: 20.908, lng: 110.097,
    scores: { soup: 7.0, meat: 9.0, skin: 8.5, dip: 9.0, experience: 7.5 },
    objective: { spicy: 20, sweet: 18, sour: 30, bitter: 5, salty: 48 },
    description: '雷州白切技法，原汁原味，蘸沙姜酱油+酸梅酱，清爽回甘',
    specialDishes: ['白切狗肉', '狗肉酸菜煲', '沙姜狗杂'],
    priceRange: '¥45-75/人', image: '',
    createdAt: '2025-04-05T09:00:00Z', updatedAt: '2025-04-05T09:00:00Z',
  },
  {
    id: 'r006', name: '文山狗肉米线', province: '云南', city: '文山',
    address: '文山市东风路15号', lat: 23.376, lng: 104.214,
    scores: { soup: 8.5, meat: 8.0, skin: 7.5, dip: 8.5, experience: 7.5 },
    objective: { spicy: 40, sweet: 10, sour: 20, bitter: 7, salty: 55 },
    description: '过桥米线的另一面——狗肉米线，汤头浓郁，薄荷点睛',
    specialDishes: ['狗肉米线', '薄荷狗肉', '酸笋狗肉', '狗肉凉拌'],
    priceRange: '¥30-55/人', image: '',
    createdAt: '2025-01-28T06:00:00Z', updatedAt: '2025-01-28T06:00:00Z',
  },
  {
    id: 'r007', name: '桂林狗肉一条街·老四家', province: '广西', city: '桂林',
    address: '象山区翠竹路狗肉街11号', lat: 25.264, lng: 110.287,
    scores: { soup: 7.5, meat: 8.0, skin: 9.0, dip: 8.0, experience: 7.0 },
    objective: { spicy: 38, sweet: 15, sour: 12, bitter: 6, salty: 53 },
    description: '桂林狗肉一条街扛把子，脆皮狗肉火锅，皮如烤乳猪般酥脆',
    specialDishes: ['脆皮狗肉火锅', '黄焖狗肉', '狗肉焖饭'],
    priceRange: '¥55-90/人', image: '',
    createdAt: '2024-12-12T10:00:00Z', updatedAt: '2025-01-20T08:00:00Z',
  },
  {
    id: 'r008', name: '荆州狗肉大王', province: '湖北', city: '荆州',
    address: '荆州区郢都路42号', lat: 30.353, lng: 112.192,
    scores: { soup: 8.0, meat: 8.5, skin: 8.0, dip: 8.0, experience: 7.0 },
    objective: { spicy: 50, sweet: 10, sour: 15, bitter: 8, salty: 58 },
    description: '荆州三十年老店，花椒辣椒双管齐下，冬天祛寒利器',
    specialDishes: ['麻辣狗肉锅', '狗肉火锅', '狗鞭酒'],
    priceRange: '¥60-100/人', image: '',
    createdAt: '2024-10-18T07:30:00Z', updatedAt: '2024-10-18T07:30:00Z',
  },
  {
    id: 'r009', name: '衡阳狗肉王', province: '湖南', city: '衡阳',
    address: '蒸湘区解放大道168号', lat: 26.893, lng: 112.574,
    scores: { soup: 8.5, meat: 9.0, skin: 8.5, dip: 9.5, experience: 8.0 },
    objective: { spicy: 65, sweet: 8, sour: 10, bitter: 5, salty: 60 },
    description: '衡阳狗肉天花板，剁椒+紫苏+蒜蓉蘸水，辣到灵魂出窍',
    specialDishes: ['剁椒狗肉', '紫苏狗肉', '狗肉火锅'],
    priceRange: '¥55-90/人', image: '',
    createdAt: '2025-03-22T08:00:00Z', updatedAt: '2025-03-22T08:00:00Z',
  },
  {
    id: 'r010', name: '乐山狗肉翘脚牛肉', province: '四川', city: '乐山',
    address: '乐山市中区张公桥街88号', lat: 29.586, lng: 103.762,
    scores: { soup: 9.0, meat: 8.5, skin: 8.0, dip: 9.0, experience: 8.5 },
    objective: { spicy: 58, sweet: 5, sour: 8, bitter: 4, salty: 62 },
    description: '乐山张公桥美食街，狗肉版翘脚牛肉，蘸干碟辣得过瘾',
    specialDishes: ['翘脚狗肉', '干拌狗肉', '狗肉血旺'],
    priceRange: '¥45-80/人', image: '',
    createdAt: '2025-05-10T06:00:00Z', updatedAt: '2025-05-10T06:00:00Z',
  },
];

interface AppState {
  restaurants: Restaurant[];
  selectedId: string | null;
  sidebarOpen: boolean;

  addRestaurant: (r: Restaurant) => void;
  updateRestaurant: (id: string, data: Partial<Restaurant>) => void;
  deleteRestaurant: (id: string) => void;
  setSelectedId: (id: string | null) => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  restaurants: SEED,
  selectedId: null,
  sidebarOpen: true,

  addRestaurant: (r) =>
    set((s) => ({ restaurants: [...s.restaurants, r] })),

  updateRestaurant: (id, data) =>
    set((s) => ({
      restaurants: s.restaurants.map((r) =>
        r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
      ),
    })),

  deleteRestaurant: (id) =>
    set((s) => ({
      restaurants: s.restaurants.filter((r) => r.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId,
    })),

  setSelectedId: (id) => set({ selectedId: id }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
