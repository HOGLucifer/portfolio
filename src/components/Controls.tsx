import type { PointerEvent } from 'react';

interface Props { onDrive: (key: string, pressed: boolean) => void; }

export function Controls({ onDrive }: Props) {
  const press = (event: PointerEvent<HTMLButtonElement>, key: string) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    onDrive(key, true);
  };
  const release = (event: PointerEvent<HTMLButtonElement>, key: string) => {
    event.preventDefault();
    onDrive(key, false);
  };
  const button = (key: string, arrow: string, label: string) => <button type="button" aria-label={label} onPointerDown={e => press(e, key)} onPointerUp={e => release(e, key)} onPointerCancel={e => release(e, key)} onLostPointerCapture={e => release(e, key)}>{arrow}</button>;
  return <div className="touch-controls" aria-label="Touch driving controls"><div>{button('ArrowUp', '\u25B2', 'Drive up')}</div><div>{button('ArrowLeft', '\u25C0', 'Drive left')}{button('ArrowDown', '\u25BC', 'Drive down')}{button('ArrowRight', '\u25B6', 'Drive right')}</div></div>;
}
