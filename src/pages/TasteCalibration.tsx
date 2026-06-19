import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Utensils } from 'lucide-react';
import Header from '@/components/Header';
import api, { type AnchorFood, type TasteDim } from '@/utils/api';

const DIMS: TasteDim[] = ['spicy', 'sweet', 'sour', 'bitter', 'salty'];
const LABELS: Record<string, string> = { spicy: '辣', sweet: '甜', sour: '酸', bitter: '苦', salty: '咸' };
const COLORS: Record<string, string> = { spicy: '#f43f5e', sweet: '#f59e0b', sour: '#22c55e', bitter: '#b8855c', salty: '#38bdf8' };

function getUserId(): string {
  const key = 'taste_user_id';
  let id = localStorage.getItem(key);
  if (!id) { id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); localStorage.setItem(key, id); }
  return id;
}

export default function TasteCalibration() {
  const navigate = useNavigate();
  const userId = getUserId();
  const [anchor, setAnchor] = useState<AnchorFood | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({ spicy: 5, sweet: 5, sour: 5, bitter: 5, salty: 5 });
  const [result, setResult] = useState<Record<string, { slope: number; intercept: number; r2: number }> | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<'intro' | 'rate' | 'done'>('intro');

  useEffect(() => { api.getAnchorFoods().then((res) => { if (res.anchors.length > 0) setAnchor(res.anchors[0]); }).catch(() => {}); }, []);

  const handleSubmit = async () => {
    if (!anchor) return;
    setSubmitting(true);
    try {
      const res = await api.submitAnchorCalibrate(userId, [{
        anchorId: anchor.anchor_id,
        scores: { spicy: scores.spicy ?? 5, sweet: scores.sweet ?? 5, sour: scores.sour ?? 5, bitter: scores.bitter ?? 5, salty: scores.salty ?? 5 },
      }]);
      setResult(res.dimensions);
      setStep('done');
    } catch { setStep('done'); } finally { setSubmitting(false); }
  };

  return (
    <div className="min-h-screen bg-site-bg pt-12 pb-20">
      <Header />
      <div className="max-w-lg mx-auto px-4 sm:px-6 pt-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-site-blue text-sm font-medium mb-6 hover:opacity-80">
          <ArrowLeft className="w-4 h-4" /> 返回
        </button>
        <h1 className="text-2xl font-semibold text-site-text mb-1">口味校准</h1>
        <p className="text-sm text-site-mute mb-8">唯一参照物 · 营多拉面</p>

        {/* intro */}
        {step === 'intro' && (
          <div className="card p-8 text-center anim-rise">
            <div className="w-16 h-16 rounded-full bg-site-amber/15 flex items-center justify-center mx-auto mb-5">
              <Utensils className="w-8 h-8 text-site-amber" />
            </div>
            <h2 className="text-xl font-semibold text-site-text mb-3">你吃过营多拉面吗？</h2>
            <p className="text-sm text-site-mute mb-6 leading-relaxed">
              Indomie Goreng 原味拌面，全球销量最高的方便面。
              用它校准你的五维味觉坐标系。
            </p>
            <div className="flex justify-center gap-2 mb-6">
              {DIMS.map((d) => (
                <span key={d} className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ background: COLORS[d] }}>{LABELS[d]}</span>
              ))}
            </div>
            <p className="text-xs text-site-faint mb-6">回答：营多拉面有多辣？多甜？多酸？多苦？多咸？<br /><span className="text-site-blue">1「没有」- 10「极强」</span></p>
            <button onClick={() => setStep('rate')} className="btn-primary">开始</button>
          </div>
        )}

        {/* rate */}
        {step === 'rate' && anchor && (
          <div className="anim-rise">
            <div className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-site-amber/15 flex items-center justify-center"><Utensils className="w-5 h-5 text-site-amber" /></div>
                <div>
                  <h2 className="text-base font-semibold text-site-text">{anchor.name}</h2>
                  <p className="text-xs text-site-mute">{anchor.description}</p>
                </div>
              </div>
              <div className="space-y-3">
                {DIMS.map((dim) => (
                  <div key={dim} className="p-3 rounded-[10px] bg-site-surf border border-site-line/30">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium" style={{ color: COLORS[dim] }}>{LABELS[dim]}</span>
                      <span className="text-xs text-site-faint">1「没有」- 10「极强」</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-site-faint w-6 text-right">1</span>
                      <input type="range" min="1" max="10" step="1" value={scores[dim] ?? 5} onChange={(e) => setScores((prev) => ({ ...prev, [dim]: parseInt(e.target.value) }))} className="flex-1 accent-site-blue h-1" />
                      <span className="text-xs text-site-faint w-6">10</span>
                      <span className="w-6 text-center text-sm font-semibold text-site-text">{scores[dim] ?? 5}</span>
                    </div>
                    <div className="mt-1 meter"><div className="meter-fill" style={{ width: `${((scores[dim] ?? 5) / 10) * 100}%`, background: COLORS[dim] }} /></div>
                  </div>
                ))}
              </div>
              <button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full !py-3 mt-4 !bg-site-green hover:!bg-site-green" style={{ boxShadow: '0 0 0 1px rgba(34,197,94,0.3), 0 2px 8px rgba(34,197,94,0.15)' }}>
                {submitting ? '校准中...' : '完成校准'}
              </button>
            </div>
          </div>
        )}

        {/* done */}
        {step === 'done' && (
          <div className="anim-rise space-y-4">
            <div className="card p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-site-green/15 flex items-center justify-center mx-auto mb-4"><Check className="w-7 h-7 text-site-green" /></div>
              <h2 className="text-xl font-semibold text-site-text mb-4">校准完成</h2>
              <div className="grid grid-cols-5 gap-3 mb-5">
                {DIMS.map((dim) => {
                  const r = result?.[dim];
                  const objective = anchor ? (anchor as any)[`objective_${dim}`] as number : 0;
                  return (
                    <div key={dim} className="text-center">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-1 text-white text-[11px] font-semibold" style={{ background: COLORS[dim] }}>{LABELS[dim]}</div>
                      <div className="text-[10px] text-site-faint leading-tight">客观 {objective}{r && <><br />偏移 {r.intercept > 0 ? '+' : ''}{r.intercept.toFixed(0)}</>}</div>
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-site-mute">营多拉面在你口中是「{scores.salty} 分咸」<br />系统记录了五维感知偏移</p>
            </div>
            <button onClick={() => navigate('/add')} className="btn-primary w-full !py-3">去添加餐厅</button>
          </div>
        )}
      </div>
    </div>
  );
}
