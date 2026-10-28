import { useEffect, useRef } from 'react';

const LINK_DISTANCE = 110;
const POINTER_REACH = 150;
const FLAG_INTERVAL = 3200;

// A faint drifting node graph that fills its parent. Nodes near the pointer
// light up like a scan, and now and then one node gets flagged with an amber ring.
export default function HeaderNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let nodes = [];
    let frameId = 0;
    let lastFlag = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(60, Math.round((width * height) / 9000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        flag: 0,
        near: 0,
      }));
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (!reduceMotion && time - lastFlag > FLAG_INTERVAL && nodes.length) {
        nodes[Math.floor(Math.random() * nodes.length)].flag = 1;
        lastFlag = time;
      }

      for (const node of nodes) {
        if (!reduceMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
        node.near = Math.max(0, 1 - Math.hypot(node.x - pointer.x, node.y - pointer.y) / POINTER_REACH);
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > LINK_DISTANCE) continue;
          const strength = 1 - d / LINK_DISTANCE;
          const near = Math.max(a.near, b.near);
          ctx.strokeStyle = near > 0
            ? `rgba(126, 226, 168, ${strength * (0.06 + near * 0.35)})`
            : `rgba(255, 255, 255, ${strength * 0.06})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = node.near > 0
          ? `rgba(126, 226, 168, ${0.3 + node.near * 0.6})`
          : 'rgba(255, 255, 255, 0.22)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.2 + node.near, 0, Math.PI * 2);
        ctx.fill();

        if (node.flag > 0) {
          ctx.strokeStyle = `rgba(242, 184, 102, ${node.flag * 0.6})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3 + (1 - node.flag) * 14, 0, Math.PI * 2);
          ctx.stroke();
          node.flag = Math.max(0, node.flag - 0.008);
        }
      }

      if (!reduceMotion && visible) frameId = requestAnimationFrame(draw);
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (reduceMotion) draw(0);
    };
    const onResize = () => {
      resize();
      if (reduceMotion) draw(0);
    };

    // Stop animating once the header scrolls out of view or the tab is hidden.
    const restart = () => {
      cancelAnimationFrame(frameId);
      if (visible && !document.hidden && !reduceMotion) frameId = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });

    resize();
    frameId = requestAnimationFrame(draw);
    observer.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', restart);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', restart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
    />
  );
}
