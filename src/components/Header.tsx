import { Link, useLocation } from 'react-router-dom';
import { Plus, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { to: '/', label: '首页' },
  { to: '/map', label: '地图' },
  { to: '/calibrate', label: '校准' },
];

export default function Header() {
  const loc = useLocation();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-site-line/50">
      <div className="max-w-7xl mx-auto px-5 h-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 select-none">
          <span className="font-semibold text-[17px] text-site-text tracking-tight">
            阻止汪星占领地球
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={cn(
                'px-3 py-1.5 rounded-[10px] text-sm font-medium transition-colors duration-200',
                loc.pathname === n.to
                  ? 'text-site-blue bg-site-blue/10'
                  : 'text-site-mute hover:text-site-text'
              )}
            >
              {n.label}
            </Link>
          ))}
          <span className="w-px h-5 bg-site-line/80 mx-1.5" />
          <Link to="/add" className="btn-primary !px-4 !py-1.5 !gap-1.5 !text-[13px]">
            <Plus className="w-3.5 h-3.5" /> 添加
          </Link>
        </nav>
      </div>
    </header>
  );
}
