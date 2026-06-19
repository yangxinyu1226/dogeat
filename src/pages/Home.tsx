import { Link } from 'react-router-dom';
import { MapPin, Plus } from 'lucide-react';
import Header from '@/components/Header';
import { useStore } from '@/store/useStore';

const DIMS = [
  { label: '汤底', desc: '鲜度、醇厚度、回甘与药材搭配', color: '#22c55e' },
  { label: '肉质', desc: '嫩度、纤维感、汁水与入味程度', color: '#3b82f6' },
  { label: '皮感', desc: '脆度/Q弹度、胶质感与油脂平衡', color: '#f59e0b' },
  { label: '蘸水', desc: '辣度曲线、酸香平衡与香料层次', color: '#f43f5e' },
  { label: '体验', desc: '环境、重量、性价比与记忆点', color: '#a855f7' },
];

export default function Home() {
  const count = useStore((s) => s.restaurants.length);
  return (
    <div className="min-h-screen bg-site-bg">
      <Header />
      {/* ─── Hero ─── */}
      <section className="relative pt-36 pb-16 px-4 text-center">
        {/* subtle glow */}
        <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-site-blue/8 blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto relative">
          <span className="inline-block px-3 py-1 rounded-full bg-site-blue/10 text-site-blue text-xs font-medium mb-5 tracking-wide anim-fade">
            狗肉美食评价指南
          </span>
          <h1 className="text-hero text-site-text mb-5 anim-rise" style={{ animationDelay: '0.08s' }}>
            阻止汪星占领地球
          </h1>
          <p className="text-body text-site-mute max-w-md mx-auto mb-10 anim-rise" style={{ animationDelay: '0.14s' }}>
            像杯测咖啡一样评价狗肉。五维量化，每一口都有迹可循。
          </p>
          <div className="flex items-center justify-center gap-3 anim-rise" style={{ animationDelay: '0.2s' }}>
            <Link to="/add" className="btn-primary"><Plus className="w-4 h-4" />开始添加</Link>
            <Link to="/map" className="btn-ghost"><MapPin className="w-4 h-4" />查看地图</Link>
          </div>
          {count > 0 && (
            <p className="text-sm text-site-faint mt-6 anim-fade" style={{ animationDelay: '0.35s' }}>
              已收录 <span className="text-site-text font-semibold">{count}</span> 家餐厅
            </p>
          )}
        </div>
      </section>

      {/* ─── 五维体系 ─── */}
      <section id="system" className="py-16 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-10 anim-fade">
          <h2 className="text-h2 text-site-text mb-3">五维评价体系</h2>
          <p className="text-sm text-site-mute">不是模糊的「好吃」，而是知道哪里好。</p>
        </div>
        <div className="space-y-2">
          {DIMS.map((d, i) => (
            <div key={d.label} className="card card-hover anim-rise p-4 flex items-center gap-4" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[13px] font-semibold shrink-0" style={{ background: d.color }}>
                {i + 1}
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-site-text mb-0.5">{d.label}</h3>
                <p className="text-xs text-site-mute">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 校准说明 ─── */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <div className="text-center mb-10 anim-fade">
          <h2 className="text-h2 text-site-text mb-3">校准：不失真</h2>
          <p className="text-sm text-site-mute">评分由统计方法决定，不是一个人说了算。</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: '◎', title: '多人取均值', desc: '多源评分加权平均，宽松度被追踪修正' },
            { icon: '◆', title: '贝叶斯平滑', desc: '低样本高分会向全局均值回拉' },
            { icon: '◷', title: '时间衰减', desc: '12个月前的评分权重降低30%' },
          ].map((c, i) => (
            <div key={i} className="card card-hover p-5 flex flex-col items-center text-center anim-rise" style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="text-2xl mb-3 opacity-40">{c.icon}</span>
              <h3 className="text-sm font-semibold text-site-text mb-1.5">{c.title}</h3>
              <p className="text-xs text-site-mute leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 px-4 text-center anim-fade">
        <h2 className="text-h2 text-site-text mb-4">{count === 0 ? '从零开始' : '持续完善'}</h2>
        <p className="text-sm text-site-mute mb-8">
          {count === 0 ? '无预置数据，每一家都由你亲自添加。' : `${count} 家餐厅已收录，继续丰富你的地图。`}
        </p>
        <Link to={count === 0 ? '/add' : '/map'} className="btn-primary">
          {count === 0 ? <Plus className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
          {count === 0 ? '开始添加' : '查看地图'}
        </Link>
      </section>

      <footer className="py-6 text-center border-t border-site-line/40">
        <p className="text-xs text-site-faint">阻止汪星占领地球 · 狗肉美食评价指南</p>
      </footer>
    </div>
  );
}
