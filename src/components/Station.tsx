import type { StationData } from '../types';
interface Props { station: StationData; active: boolean; onActivate: () => void; }
export function Station({ station, active, onActivate }: Props) {
  const Icon = station.icon;
  return <button className={`station station-${station.id} ${active ? 'station-active' : ''}`} style={{ left: `${station.x}%`, top: `${station.y}%`, '--station': station.color } as React.CSSProperties} onClick={onActivate} aria-label={`Open ${station.label}: ${station.description}`}>
    <span className="station-ring"/><span className="station-icon"><Icon size={22}/></span><span className="station-label">{station.label}</span>
  </button>;
}
