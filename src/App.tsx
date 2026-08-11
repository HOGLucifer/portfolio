import { useCallback, useEffect, useRef, useState } from 'react';
import { Car } from './components/Car';
import { ContentPanel } from './components/ContentPanel';
import { Controls } from './components/Controls';
import { Hud } from './components/Hud';
import { Station } from './components/Station';
import { stations } from './data';
import type { PanelId, StationData } from './types';

const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export default function App() {
  const [car, setCar] = useState({x:50,y:7,angle:0,moving:false});
  const state = useRef({x:50,y:7,vx:0,vy:0,distance:0,angle:0});
  const keys = useRef(new Set<string>()); const lastDock = useRef(''); const code = useRef<string[]>([]);
  const [speed,setSpeed] = useState(0); const [distance,setDistance] = useState(0);
  const [panel,setPanel] = useState<PanelId|null>(null); const [menu,setMenu] = useState(false);
  const [hint,setHint] = useState(true); const [sound,setSound] = useState(false);
  const [toast,setToast] = useState(''); const [secret,setSecret] = useState(false);
  const beep = useCallback((frequency=420) => {
    if (!sound) return;
    const C = window.AudioContext || (window as typeof window & {webkitAudioContext?:typeof AudioContext}).webkitAudioContext;
    if (!C) return; const ctx = new C(); const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
    oscillator.frequency.value=frequency; gain.gain.setValueAtTime(.035,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.12);
    oscillator.connect(gain).connect(ctx.destination); oscillator.start(); oscillator.stop(ctx.currentTime+.12);
  }, [sound]);
  const activate = useCallback((station:StationData) => {
    keys.current.clear(); state.current.vx=0; state.current.vy=0;
    if (station.kind === 'external' && station.href) {
      setToast(`Opening ${station.label}...`); beep(650);
      window.setTimeout(() => { window.open(station.href, '_blank', 'noopener,noreferrer'); setToast(''); }, 900);
    }
    else if (station.kind !== 'external') { setPanel(station.kind); beep(520); }
  }, [beep]);
  const drive = useCallback((key:string,pressed:boolean) => { if(pressed) { keys.current.add(key); setHint(false); } else keys.current.delete(key); }, []);
  useEffect(() => {
    const down=(e:KeyboardEvent) => { if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D'].includes(e.key)) { e.preventDefault(); drive(e.key,true); }
      code.current=[...code.current,e.key].slice(-10); if(konami.every((v,i)=>v===code.current[i])) { setSecret(true); setToast('SECRET LAP UNLOCKED'); beep(880); } };
    const up=(e:KeyboardEvent) => drive(e.key,false);
    const stop=() => { keys.current.clear(); state.current.vx=0; state.current.vy=0; setCar(c=>({...c,moving:false})); };
    window.addEventListener('keydown',down); window.addEventListener('keyup',up); window.addEventListener('blur',stop); document.addEventListener('visibilitychange',stop);
    return () => { window.removeEventListener('keydown',down); window.removeEventListener('keyup',up); window.removeEventListener('blur',stop); document.removeEventListener('visibilitychange',stop); };
  }, [drive,beep]);
  // Acceleration, friction, bounds and collision radius stay here for easy physics tuning.
  useEffect(() => { let frame=0; let last=performance.now(); const loop=(now:number) => {
    const dt=Math.min((now-last)/16.67,2); last=now; const q=keys.current; const p=state.current;
    if (panel || menu) { p.vx=0; p.vy=0; setCar(c=>({...c,moving:false})); frame=requestAnimationFrame(loop); return; }
    const ax=(q.has('ArrowRight')||q.has('d')||q.has('D')?1:0)-(q.has('ArrowLeft')||q.has('a')||q.has('A')?1:0);
    const ay=(q.has('ArrowDown')||q.has('s')||q.has('S')?1:0)-(q.has('ArrowUp')||q.has('w')||q.has('W')?1:0);
    p.vx=(p.vx+ax*.085*dt)*.89; p.vy=(p.vy+ay*.085*dt)*.89; p.x=Math.max(4,Math.min(96,p.x+p.vx*dt)); p.y=Math.max(3,Math.min(96,p.y+p.vy*dt));
    const magnitude=Math.hypot(p.vx,p.vy); p.distance+=magnitude*.27*dt; if(magnitude>.02) p.angle=Math.atan2(p.vy,p.vx)*180/Math.PI+90;
    const hit=stations.find(s=>Math.hypot(p.x-s.x,p.y-s.y)<5.8); if(hit&&lastDock.current!==hit.id) { lastDock.current=hit.id; p.vx*=.15; p.vy*=.15; activate(hit); } if(!hit) lastDock.current='';
    // Keep the active stretch of road in view as the car travels down the long map.
    if (magnitude > .03) { const road=document.querySelector('main'); road?.scrollTo({top:Math.max(0,(p.y/100)*road.scrollHeight-window.innerHeight*.52),behavior:'auto'}); }
    setCar({x:p.x,y:p.y,angle:p.angle,moving:magnitude>.03}); setSpeed(magnitude); setDistance(p.distance); frame=requestAnimationFrame(loop);
  }; frame=requestAnimationFrame(loop); return()=>cancelAnimationFrame(frame); }, [activate, panel, menu]);
  return <main>
    <div className="starfield"/><div className="road-grid"/>
    <Hud speed={speed} distance={distance} sound={sound} onSound={()=>setSound(!sound)} onMenu={()=>setMenu(!menu)}/>
    <section className="scene" aria-label="Interactive portfolio map"><div className="road road-one"/><div className="road road-two"/><div className="road road-three"/><div className="start-sign"><b>START</b><span>WELCOME TO THE DRIVE</span></div>
      {stations.map(s=><Station key={s.id} station={s} active={lastDock.current===s.id} onActivate={()=>activate(s)}/>)}
      <Car {...car}/>{hint&&<div className="drive-hint">USE <kbd>WASD</kbd> / <kbd>ARROWS</kbd> TO DRIVE <span>Scroll down the road to discover every stop</span></div>}
      <div className="map-label label-one">01 // PROFILE</div><div className="map-label label-two">02 // CONNECT</div><div className="map-label label-three">03 // PLAY</div>
      <div className="minimap"><span>MAP // 01</span><i style={{left:`${car.x}%`,top:`${car.y}%`}}/></div>
    </section>
    <Controls onDrive={drive}/>
    {menu&&<nav className="fallback-nav" aria-label="Portfolio navigation"><button onClick={()=>setMenu(false)}>Close menu</button>{stations.map(s=><button key={s.id} onClick={()=>{setMenu(false);activate(s)}}>{s.label}<small>{s.description}</small></button>)}</nav>}
    {panel&&<ContentPanel panel={panel} onClose={()=>setPanel(null)}/>} {toast&&<div className="toast" role="status">{toast}</div>}
    {secret&&<div className="confetti" aria-hidden="true">{Array.from({length:28},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%8)*.09}s`}}/>)}</div>}
    <p className="sr-only">Use the accessible menu button or drive the car with arrow keys or WASD. Station buttons can also be selected directly.</p>
  </main>;
}
