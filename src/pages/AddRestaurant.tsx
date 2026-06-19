import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, FlaskConical } from 'lucide-react';
import Header from '@/components/Header';
import { useStore } from '@/store/useStore';
import { DIMENSION_LABELS, type RatingScores, type ObjectiveIndices, type Restaurant } from '@/data/types';
import api from '@/utils/api';

const DIMS = Object.keys(DIMENSION_LABELS) as (keyof RatingScores)[];

const INITIAL_SCORES: RatingScores = { soup: 5, meat: 5, skin: 5, dip: 5, experience: 5 };
const INITIAL_OBJECTIVE: ObjectiveIndices = { spicy: 50, sweet: 30, sour: 20, bitter: 15, salty: 40 };

function getUserId(): string {
  const key = 'taste_user_id';
  let id = localStorage.getItem(key);
  if (!id) { id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); localStorage.setItem(key, id); }
  return id;
}

export default function AddRestaurant() {
  const navigate = useNavigate();
  const { addRestaurant } = useStore();
  const userId = getUserId();

  const [name, setName] = useState('');
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [dishes, setDishes] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [image, setImage] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [scores, setScores] = useState<RatingScores>({ ...INITIAL_SCORES });
  const [objective, setObjective] = useState<ObjectiveIndices>({ ...INITIAL_OBJECTIVE });
  const [predictResult, setPredictResult] = useState<{ objectiveIndex: number; range: [number, number] } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !province || !city || !lat || !lng) return;
    const now = new Date().toISOString();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    addRestaurant({
      id, name, province, city, address, lat: parseFloat(lat), lng: parseFloat(lng),
      scores: { ...scores }, objective: { ...objective }, description,
      specialDishes: dishes.split(/[,，、]/).map((d) => d.trim()).filter(Boolean),
      priceRange, image, createdAt: now, updatedAt: now,
    });
    try { await api.submitRating({ userId, foodId: id, ratings: { spicy: objective.spicy / 10, sweet: objective.sweet / 10, sour: objective.sour / 10, bitter: objective.bitter / 10, salty: objective.salty / 10 } }); } catch {}
    navigate('/map');
  };

  const handleObjectiveChange = (dim: keyof ObjectiveIndices, value: number) => {
    const v = Math.max(0, Math.min(100, value));
    setObjective((prev) => ({ ...prev, [dim]: v }));
    api.predict(userId, v / 10, 'spicy', 5).then(setPredictResult).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-site-bg pt-12 pb-20">
      <Header />
      <div className="max-w-lg mx-auto px-4 sm:px-6 pt-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-site-blue text-sm font-medium mb-6 hover:opacity-80">
          <ArrowLeft className="w-4 h-4" /> 返回
        </button>
        <h1 className="text-2xl font-semibold text-site-text mb-1">添加餐厅</h1>
        <p className="text-sm text-site-mute mb-8">五维评分 + 客观口味指数</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 基本信息 */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-semibold text-site-text">基本信息</h2>
            <input className="input" placeholder="餐厅名称 *" value={name} onChange={(e) => setName(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
              <input className="input" placeholder="省份 *" value={province} onChange={(e) => setProvince(e.target.value)} required />
              <input className="input" placeholder="城市 *" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
            <input className="input" placeholder="详细地址" value={address} onChange={(e) => setAddress(e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <input className="input" placeholder="纬度 * 22.636" type="number" step="0.001" value={lat} onChange={(e) => setLat(e.target.value)} required />
              <input className="input" placeholder="经度 * 110.164" type="number" step="0.001" value={lng} onChange={(e) => setLng(e.target.value)} required />
            </div>
            <input className="input" placeholder="图片链接" value={image} onChange={(e) => setImage(e.target.value)} />
            <textarea className="input min-h-[80px]" placeholder="简短描述" value={description} onChange={(e) => setDescription(e.target.value)} />
            <input className="input" placeholder="特色菜（逗号分隔）" value={dishes} onChange={(e) => setDishes(e.target.value)} />
            <input className="input" placeholder="人均 ¥50-100" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} />
          </div>

          {/* 主观五维 */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-semibold text-site-text">主观评分 0-10</h2>
            {DIMS.map((dim) => (
              <div key={dim} className="flex items-center gap-3">
                <span className="w-12 text-xs text-site-mute text-right shrink-0">{DIMENSION_LABELS[dim]}</span>
                <input type="range" min="0" max="10" step="0.5" value={scores[dim]} onChange={(e) => setScores((prev) => ({ ...prev, [dim]: Math.max(0, Math.min(10, parseFloat(e.target.value))) }))} className="flex-1 accent-site-blue h-1" />
                <span className="w-6 text-xs font-medium text-site-text text-right">{scores[dim]}</span>
              </div>
            ))}
          </div>

          {/* 客观指数 */}
          <div className="card p-5 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <FlaskConical className="w-4 h-4 text-site-blue" />
              <h2 className="text-sm font-semibold text-site-text">客观口味指数 0-100</h2>
            </div>
            <p className="text-xs text-site-faint">微辣≈20 · 中辣≈50 · 变态辣≈90</p>
            {[
              { key: 'spicy' as const, label: '辣度' },
              { key: 'sweet' as const, label: '甜度' },
              { key: 'sour' as const, label: '酸度' },
              { key: 'bitter' as const, label: '苦度' },
              { key: 'salty' as const, label: '咸度' },
            ].map((item) => (
              <div key={item.key} className="flex items-center gap-3">
                <span className="w-12 text-xs text-site-mute text-right shrink-0">{item.label}</span>
                <input type="range" min="0" max="100" step="1" value={objective[item.key]} onChange={(e) => handleObjectiveChange(item.key, parseInt(e.target.value))} className="flex-1 accent-site-amber h-1" />
                <span className="w-16 text-xs font-mono font-medium text-site-text text-right">{objective[item.key]}<span className="text-site-faint font-normal ml-0.5">/100</span></span>
              </div>
            ))}
            {predictResult && (
              <div className="mt-2 p-3 rounded-lg bg-site-surf border border-site-line/30 text-xs text-site-mute">
                辣度 {objective.spicy}/100 约等于你的 <span className="font-semibold text-site-text">{(predictResult.objectiveIndex / 10).toFixed(1)} 分</span>
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary w-full !py-3">添加餐厅</button>
        </form>
      </div>
    </div>
  );
}
