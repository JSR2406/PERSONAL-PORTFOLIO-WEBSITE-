import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

interface DataStream {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  char: string;
  color: string;
}

interface HexNode {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
}

export function CyberpunkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const dataStreamsRef = useRef<DataStream[]>([]);
  const hexNodesRef = useRef<HexNode[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = {
      cyan: 'rgba(0, 255, 255, 0.8)',
      pink: 'rgba(255, 0, 255, 0.8)',
      green: 'rgba(57, 255, 20, 0.8)',
      purple: 'rgba(138, 43, 226, 0.8)',
    };

    const colorArray = [colors.cyan, colors.pink, colors.green, colors.purple];

    // Initialize particles with cyberpunk colors
    particlesRef.current = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.6 + 0.2,
      color: colorArray[Math.floor(Math.random() * colorArray.length)],
    }));

    // Initialize data streams (Matrix-style)
    const chars = '01アイウエオカキクケコサシスセソタチツテト';
    dataStreamsRef.current = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      speed: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      char: chars[Math.floor(Math.random() * chars.length)],
      color: colorArray[Math.floor(Math.random() * colorArray.length)],
    }));

    // Initialize hexagonal nodes
    hexNodesRef.current = Array.from({ length: 15 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 40 + 20,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.3 + 0.1,
      color: colorArray[Math.floor(Math.random() * colorArray.length)],
    }));

    const drawHexagon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i + rotation;
        const hx = x + size * Math.cos(angle);
        const hy = y + size * Math.sin(angle);
        if (i === 0) {
          ctx.moveTo(hx, hy);
        } else {
          ctx.lineTo(hx, hy);
        }
      }
      ctx.closePath();
    };

    const animate = () => {
      // Create fade effect instead of clearing
      ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw cyberpunk grid
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw radial gradient around mouse
      const gradient = ctx.createRadialGradient(
        mousePos.x,
        mousePos.y,
        0,
        mousePos.x,
        mousePos.y,
        400
      );
      gradient.addColorStop(0, 'rgba(0, 255, 255, 0.15)');
      gradient.addColorStop(0.5, 'rgba(255, 0, 255, 0.08)');
      gradient.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update hexagonal nodes
      hexNodesRef.current.forEach((node) => {
        node.rotation += node.rotationSpeed;
        
        ctx.strokeStyle = node.color.replace('0.8', String(node.opacity));
        ctx.lineWidth = 2;
        drawHexagon(ctx, node.x, node.y, node.size, node.rotation);
        ctx.stroke();
        
        // Draw inner hexagon
        ctx.strokeStyle = node.color.replace('0.8', String(node.opacity * 0.5));
        ctx.lineWidth = 1;
        drawHexagon(ctx, node.x, node.y, node.size * 0.6, -node.rotation);
        ctx.stroke();
      });

      // Draw and update particles
      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        const particleGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        particleGradient.addColorStop(0, particle.color);
        particleGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = particleGradient;
        ctx.fill();

        // Draw connections between nearby particles
        particlesRef.current.forEach((otherParticle, otherIndex) => {
          if (index === otherIndex) return;
          
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 200) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = particle.color.replace('0.8', String(0.2 * (1 - distance / 200)));
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Draw data streams (Matrix effect)
      dataStreamsRef.current.forEach((stream) => {
        stream.y += stream.speed;
        
        if (stream.y > canvas.height + 50) {
          stream.y = -50;
          stream.x = Math.random() * canvas.width;
        }

        ctx.font = '16px monospace';
        ctx.fillStyle = stream.color.replace('0.8', String(stream.opacity));
        ctx.fillText(stream.char, stream.x, stream.y);
        
        // Draw trail
        ctx.fillStyle = stream.color.replace('0.8', String(stream.opacity * 0.3));
        ctx.fillText(stream.char, stream.x, stream.y - 20);
        ctx.fillStyle = stream.color.replace('0.8', String(stream.opacity * 0.1));
        ctx.fillText(stream.char, stream.x, stream.y - 40);
      });

      // Draw scanning lines
      const scanLineY = (Date.now() / 15) % canvas.height;
      const scanGradient = ctx.createLinearGradient(0, scanLineY - 2, 0, scanLineY + 2);
      scanGradient.addColorStop(0, 'rgba(0, 255, 255, 0)');
      scanGradient.addColorStop(0.5, 'rgba(0, 255, 255, 0.3)');
      scanGradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanLineY - 2, canvas.width, 4);

      // Draw rotating geometric elements
      const time = Date.now() / 1000;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      // Large rotating hexagon
      ctx.save();
      ctx.translate(centerX + Math.sin(time * 0.5) * 150, centerY + Math.cos(time * 0.5) * 150);
      ctx.strokeStyle = 'rgba(255, 0, 255, 0.1)';
      ctx.lineWidth = 2;
      drawHexagon(ctx, 0, 0, 80, time);
      ctx.stroke();
      ctx.restore();

      // Corner accent elements
      const corners = [
        { x: 50, y: 50 },
        { x: canvas.width - 50, y: 50 },
        { x: 50, y: canvas.height - 50 },
        { x: canvas.width - 50, y: canvas.height - 50 },
      ];

      corners.forEach((corner, index) => {
        ctx.save();
        ctx.translate(corner.x, corner.y);
        ctx.rotate(time + index * Math.PI / 2);
        
        ctx.strokeStyle = colorArray[index];
        ctx.lineWidth = 2;
        
        // Draw L-shape bracket
        ctx.beginPath();
        ctx.moveTo(-20, -20);
        ctx.lineTo(-20, -5);
        ctx.moveTo(-20, -20);
        ctx.lineTo(-5, -20);
        ctx.stroke();
        
        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
