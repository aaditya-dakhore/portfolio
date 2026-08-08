import { useEffect, useRef } from 'react';

/**
 * ShapeGrid — animated hexagon grid background
 * Matches config picked from reactbits.dev Background Studio:
 * shape: hexagon | squareSize: 45 | direction: down | speed: 1 | hoverTrailAmount: 6
 */
export default function ShapeGrid({
  squareSize = 45,
  speed = 1,
  direction = 'down',
  hoverTrailAmount = 6,
  color = 'rgba(255, 255, 255, 0.15)',
  hoverColor = 'rgba(192, 132, 252, 0.6)', // accent purple, adjust later if palette changes
  backgroundColor = '#0a0a0a',
}) {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const hoveredCellsRef = useRef(new Map());
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const offsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height;

    const hexHeight = squareSize * Math.sqrt(3);
    const hexWidth = squareSize * 2;
    const vertSpacing = hexHeight;
    const horizSpacing = hexWidth * 0.75;

    function resize() {
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function drawHexagon(cx, cy, size, fillStyle) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const x = cx + size * Math.cos(angle);
        const y = cy + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = fillStyle;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function animate() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, w, h);

      const dirMultiplier = direction === 'down' ? 1 : direction === 'up' ? -1 : 0;
      offsetRef.current += speed * 0.3 * dirMultiplier;
      const offset = offsetRef.current % vertSpacing;

      const cols = Math.ceil(w / horizSpacing) + 2;
      const rows = Math.ceil(h / vertSpacing) + 2;

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const x = col * horizSpacing;
          const y = row * vertSpacing + (col % 2 !== 0 ? vertSpacing / 2 : 0) + offset;

          const dx = mouseRef.current.x - x;
          const dy = mouseRef.current.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const hoverRadius = squareSize * hoverTrailAmount * 0.3;

          let strokeColor = color;
          if (dist < hoverRadius) {
            const intensity = 1 - dist / hoverRadius;
            strokeColor = hoverColor.replace(/[\d.]+\)$/, `${intensity * 0.6})`);
          }

          drawHexagon(x, y, squareSize * 0.9, strokeColor);
        }
      }

      requestRef.current = requestAnimationFrame(animate);
    }

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function handleMouseLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(requestRef.current);
    };
  }, [squareSize, speed, direction, hoverTrailAmount, color, hoverColor, backgroundColor]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  );
}
