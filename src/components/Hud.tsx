import { Menu, Volume2, VolumeX } from 'lucide-react';
interface Props { speed: number; distance: number; sound: boolean; onSound: () => void; onMenu: () => void; }
export function Hud({ speed, distance, sound, onSound, onMenu }: Props) { return <>
  <header className="brand"><span className="brand-mark">PD</span><span>PRAGYENDU.DEY<small>DRIVE // PORTFOLIO</small></span></header>
  <div className="hud" aria-label="Driving statistics"><span>SPD <b>{String(Math.round(speed * 9)).padStart(2, '0')}</b></span><span>DST <b>{Math.round(distance)}m</b></span></div>
  <div className="utility"><button onClick={onSound} aria-label={sound ? 'Mute driving sounds' : 'Enable driving sounds'}>{sound ? <Volume2/> : <VolumeX/>}</button><button onClick={onMenu} aria-label="Open accessible navigation"><Menu/></button></div>
  </>; }
