import { useEffect, useState } from 'react';

export default function Crosshair({ containerRef, color = '#ffffff', targeted = false }) {
  const [pos, setPos] = useState({ x: -1, y: -1 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = containerRef?.current ?? window;
    const isWindow = !containerRef?.current;

    const getLocalPos = (e) => {
      if (isWindow) return { x: e.clientX, y: e.clientY };
      const rect = containerRef.current.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMove = (e) => { setPos(getLocalPos(e)); setVisible(true); };
    const onLeave = () => setVisible(false);

    container.addEventListener('mousemove', onMove);
    if (!isWindow) container.addEventListener('mouseleave', onLeave);

    return () => {
      container.removeEventListener('mousemove', onMove);
      if (!isWindow) container.removeEventListener('mouseleave', onLeave);
    };
  }, [containerRef]);

  if (!visible) return null;

  const line = {
    position: 'absolute',
    background: color,
    opacity: 0.35,
    pointerEvents: 'none',
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 50 }}>
      {/* Horizontal */}
      <div style={{ ...line, top: pos.y, left: 0, right: 0, height: '1px', transform: 'translateY(-50%)' }} />
      {/* Vertical */}
      <div style={{ ...line, left: pos.x, top: 0, bottom: 0, width: '1px', transform: 'translateX(-50%)' }} />
      {/* Target ring */}
      {targeted && (
        <div style={{
          position: 'absolute',
          top: pos.y,
          left: pos.x,
          width: 20,
          height: 20,
          border: `1px solid ${color}`,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.7,
          pointerEvents: 'none',
        }} />
      )}
    </div>
  );
}
