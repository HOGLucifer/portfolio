interface Props { x: number; y: number; angle: number; moving: boolean; }
export function Car({ x, y, angle, moving }: Props) {
  return <div className={'car ' + (moving ? 'car-moving' : '')} style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${angle}deg)` }} aria-hidden="true">
    <span className="car-light car-light-left"/><span className="car-light car-light-right"/><span className="car-wheel wheel-left"/><span className="car-wheel wheel-right"/>
    <div className="car-body"><i className="car-windshield"/><b className="car-core"/><em className="car-stripe"/></div><span className="car-trail"/>
  </div>;
}
