import { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/Header';
import RestaurantDetail from '@/components/RestaurantDetail';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

const createIcon = (avg: number) =>
  L.divIcon({
    className: '',
    html: `<div style="
      width:${avg >= 8 ? 34 : avg >= 6 ? 30 : 26}px;
      height:${avg >= 8 ? 34 : avg >= 6 ? 30 : 26}px;
      background:${avg >= 8 ? '#3b82f6' : avg >= 6 ? '#22c55e' : '#5c5c6e'};
      border:2px solid rgba(255,255,255,0.2);
      border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 0 16px ${avg >= 8 ? 'rgba(59,130,246,0.4)' : avg >= 6 ? 'rgba(34,197,94,0.3)' : 'rgba(92,92,110,0.2)'};
      font-size:11px;font-weight:600;color:white;
      font-family:Inter,-apple-system,sans-serif;
    ">${avg.toFixed(1)}</div>`,
    iconSize: [avg >= 8 ? 34 : avg >= 6 ? 30 : 26, avg >= 8 ? 34 : avg >= 6 ? 30 : 26],
    iconAnchor: [avg >= 8 ? 17 : avg >= 6 ? 15 : 13, avg >= 8 ? 17 : avg >= 6 ? 15 : 13],
    popupAnchor: [0, -6],
  });

export default function MapPage() {
  const { restaurants, setSelectedId, sidebarOpen, setSidebarOpen } = useStore();
  const [searchText, setSearchText] = useState('');
  const [filterProvince, setFilterProvince] = useState('');

  const provinces = useMemo(
    () => [...new Set(restaurants.map((r) => r.province))].sort(),
    [restaurants]
  );

  const filtered = useMemo(() =>
    restaurants.filter((r) => {
      const mProvince = !filterProvince || r.province === filterProvince;
      const mSearch = !searchText ||
        r.name.includes(searchText) || r.city.includes(searchText) ||
        r.province.includes(searchText) || r.specialDishes.some((d) => d.includes(searchText));
      return mProvince && mSearch;
    }),
    [restaurants, filterProvince, searchText]
  );

  return (
    <div className="min-h-screen bg-site-bg pt-12">
      <Header />
      <div className="h-[calc(100vh-3rem)] flex relative">
        {/* ── Sidebar ── */}
        <div className={cn(
          'w-72 bg-site-surf border-r border-site-line/50 flex flex-col transition-all duration-300 overflow-hidden shrink-0',
          !sidebarOpen && 'w-0 border-r-0'
        )}>
          <div className="p-3 border-b border-site-line/50 space-y-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-site-faint" />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="搜索…"
                className="w-full pl-8 pr-3 py-2 text-sm rounded-[10px] bg-site-bg border border-site-line/60 text-site-text placeholder:text-site-faint outline-none focus:border-site-blue/40 transition-colors"
              />
            </div>
            <select
              value={filterProvince}
              onChange={(e) => setFilterProvince(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[10px] bg-site-bg border border-site-line/60 text-site-text outline-none focus:border-site-blue/40 transition-colors cursor-pointer"
            >
              <option value="">全部省份</option>
              {provinces.map((p) => <option key={p}>{p}</option>)}
            </select>
            <p className="text-xs text-site-faint">{filtered.length} 家</p>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {restaurants.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-sm text-site-mute">还没有餐厅</p>
              </div>
            ) : (
              filtered.map((r) => {
                const avg = Object.values(r.scores).reduce((a, b) => a + b, 0) / 5;
                return (
                  <button
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className="w-full text-left p-3 rounded-lg hover:bg-site-card transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-site-text truncate flex-1">{r.name}</span>
                      <span className="text-xs font-semibold text-site-blue ml-2">{avg.toFixed(1)}</span>
                    </div>
                    <p className="text-xs text-site-faint mt-0.5">{r.province} · {r.city}</p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* ── Toggle ── */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute z-[60] w-7 h-7 bg-site-card border border-site-line/60 rounded-full flex items-center justify-center text-site-mute hover:text-site-text transition-all shadow-lg"
          style={{ left: sidebarOpen ? '18.5rem' : '0.5rem', top: '0.75rem' }}
        >
          <SlidersHorizontal className={cn('w-3.5 h-3.5 transition-transform', !sidebarOpen && 'scale-x-[-1]')} />
        </button>

        {/* ── Map ── */}
        <div className="flex-1 relative min-h-0">
          <MapContainer
            center={[35.86, 104.19]}
            zoom={5}
            minZoom={4}
            maxZoom={12}
            className="w-full h-full"
            zoomControl={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map((r) => {
              const avg = Object.values(r.scores).reduce((a, b) => a + b, 0) / 5;
              return (
                <Marker
                  key={r.id}
                  position={[r.lat, r.lng]}
                  icon={createIcon(avg)}
                  eventHandlers={{ click: () => setSelectedId(r.id) }}
                />
              );
            })}
          </MapContainer>
        </div>
      </div>
      <RestaurantDetail />
    </div>
  );
}
