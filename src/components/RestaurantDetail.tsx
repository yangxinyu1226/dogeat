import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { DIMENSION_LABELS, DIMENSION_COLORS, type RatingScores } from '@/data/types';
import RatingRadar from '@/components/RatingRadar';

export default function RestaurantDetail() {
  const { restaurants, selectedId, setSelectedId, deleteRestaurant } = useStore();
  const r = restaurants.find((rr) => rr.id === selectedId);

  useEffect(() => {
    if (!r) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [r]);

  if (!r) return null;

  const avg = Object.values(r.scores).reduce((a, b) => a + b, 0) / 5;
  const dims = Object.keys(r.scores) as (keyof RatingScores)[];

  return (
    <div className="fixed inset-0 z-[800] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm anim-fade" onClick={() => setSelectedId(null)} />
      <div className="relative w-full max-w-md max-h-[85vh] overflow-y-auto card shadow-pop anim-pop p-5">
        {/* head */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-site-text tracking-tight">{r.name}</h2>
            <p className="text-xs text-site-mute mt-0.5">{r.province} · {r.city}</p>
          </div>
          <button onClick={() => setSelectedId(null)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-site-line/40 text-site-mute transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* score badge */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-site-surf border border-site-line/30 mb-4">
          <div className="text-center">
            <div className="text-[30px] font-semibold text-site-text leading-none">{avg.toFixed(1)}</div>
            <div className="text-[10px] text-site-faint mt-0.5">综合</div>
          </div>
          <div className="flex-1">
            <RatingRadar scores={r.scores} size={90} />
          </div>
        </div>

        {/* 5d scores */}
        <div className="space-y-2.5 mb-4">
          {dims.map((d) => (
            <div key={d} className="flex items-center gap-3">
              <span className="w-10 text-xs text-site-mute text-right shrink-0">{DIMENSION_LABELS[d]}</span>
              <div className="flex-1 meter"><div className="meter-fill" style={{ width: `${(r.scores[d] / 10) * 100}%`, background: DIMENSION_COLORS[d] }} /></div>
              <span className="w-5 text-xs font-medium text-site-text text-right">{r.scores[d]}</span>
            </div>
          ))}
        </div>

        {/* objective */}
        <div className="p-3 rounded-xl bg-site-surf border border-site-line/30 mb-4">
          <p className="text-[10px] text-site-faint uppercase tracking-wider mb-2">客观口味指数 0-100</p>
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {[
              ['辣', 'spicy', '#f43f5e'],
              ['甜', 'sweet', '#f59e0b'],
              ['酸', 'sour', '#22c55e'],
              ['苦', 'bitter', '#b8855c'],
              ['咸', 'salty', '#38bdf8'],
            ].map(([label, key, color]) => (
              <div key={key as string}>
                <div className="text-lg font-semibold" style={{ color }}>{r.objective[key as keyof typeof r.objective]}</div>
                <div className="text-[10px] text-site-faint">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {r.description && <p className="text-sm text-site-mute leading-relaxed mb-3">{r.description}</p>}

        {r.specialDishes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {r.specialDishes.map((d) => <span key={d} className="tag">{d}</span>)}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-site-line/40">
          <span className="text-xs text-site-mute">{r.priceRange}</span>
          <button onClick={() => { if (confirm('确认删除？')) deleteRestaurant(r.id); }} className="text-xs text-site-rose hover:underline">删除</button>
        </div>
      </div>
    </div>
  );
}
