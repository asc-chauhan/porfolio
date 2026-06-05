import { useEffect, useRef } from "react";

/**
 * ArchDiagram - Renders an animated architecture/flow diagram
 * Props:
 *   nodes: [{ id, label, x, y, color? }]
 *   edges: [{ from, to }]
 *   width: number (default 600)
 *   height: number (default 200)
 */
export default function ArchDiagram({ nodes = [], edges = [], width = 600, height = 200 }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // HiDPI fix
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Create particles for each edge
    const initParticles = () => {
      particlesRef.current = edges.flatMap((edge) => {
        const from = nodes.find((n) => n.id === edge.from);
        const to = nodes.find((n) => n.id === edge.to);
        if (!from || !to) return [];
        return Array.from({ length: 2 }, () => ({
          fromX: from.x,
          fromY: from.y,
          toX: to.x,
          toY: to.y,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
        }));
      });
    };

    initParticles();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw edges
      edges.forEach((edge) => {
        const from = nodes.find((n) => n.id === edge.from);
        const to = nodes.find((n) => n.id === edge.to);
        if (!from || !to) return;

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = "rgba(100, 255, 218, 0.2)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Arrow head
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        const arrowSize = 6;
        const tipX = to.x - Math.cos(angle) * 30;
        const tipY = to.y - Math.sin(angle) * 30;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(
          tipX - arrowSize * Math.cos(angle - 0.5),
          tipY - arrowSize * Math.sin(angle - 0.5)
        );
        ctx.lineTo(
          tipX - arrowSize * Math.cos(angle + 0.5),
          tipY - arrowSize * Math.sin(angle + 0.5)
        );
        ctx.closePath();
        ctx.fillStyle = "rgba(100, 255, 218, 0.4)";
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((node) => {
        const boxW = node.label.length * 7.5 + 24;
        const boxH = 30;
        const x = node.x - boxW / 2;
        const y = node.y - boxH / 2;

        // Box
        ctx.fillStyle = "rgba(17, 34, 64, 0.95)";
        ctx.strokeStyle = node.color || "rgba(100, 255, 218, 0.5)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(x, y, boxW, boxH, 5);
        ctx.fill();
        ctx.stroke();

        // Label
        ctx.fillStyle = node.color || "#64ffda";
        ctx.font = "11px 'Fira Code', 'SF Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, node.x, node.y);
      });

      // Draw flowing particles
      particlesRef.current.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const x = p.fromX + (p.toX - p.fromX) * p.progress;
        const y = p.fromY + (p.toY - p.fromY) * p.progress;

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100, 255, 218, ${0.9 - p.progress * 0.5})`;
        ctx.shadowColor = "#64ffda";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [nodes, edges, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full max-w-full rounded-lg mx-auto block"
      style={{ maxWidth: `${width}px` }}
    />
  );
}
