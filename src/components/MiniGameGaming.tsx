import { useEffect, useRef, useState } from 'react';
export function MiniGameGaming() {
  const [running, setRunning] = useState(false); const [score, setScore] = useState(0); const player = useRef(50); const obstacles = useRef<{x:number;y:number}[]>([]); const move = useRef(0);
  useEffect(() => { if (!running) return; let id = 0, last = 0; const tick = (now: number) => { if (now-last > 55) { player.current = Math.max(5, Math.min(95, player.current + move.current * 5)); obstacles.current = obstacles.current.map(o => ({...o,y:o.y+5})).filter(o => o.y < 110); if (Math.random() < .18) obstacles.current.push({x: 10+Math.random()*80,y:-8}); if (obstacles.current.some(o => Math.abs(o.x-player.current)<11 && o.y>78 && o.y<98)) { setRunning(false); return; } setScore(s=>s+1); last=now; } id=requestAnimationFrame(tick); }; id=requestAnimationFrame(tick); return () => cancelAnimationFrame(id); }, [running]);
  return <section className="minigame"><div className="game-head"><span>NEON DODGE</span><b>{score}</b><button onClick={()=>{obstacles.current=[];setScore(0);setRunning(true)}}>{running ? 'RUNNING' : 'START RUN'}</button></div><div className="dodge-board" onPointerMove={e=>{if(running){const r=e.currentTarget.getBoundingClientRect();player.current=(e.clientX-r.left)/r.width*100}}}>
    {obstacles.current.map((o,i)=><i key={i} className="obstacle" style={{left:`${o.x}%`,top:`${o.y}%`}}/>)}<i className="runner" style={{left:`${player.current}%`}}/>
  </div><p>Move your pointer across the track, or use the left/right arrow keys while the game is running.</p></section>;
}
