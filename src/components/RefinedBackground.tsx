import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

interface WavePoint {
  x: number;
  y: number;
  baseY: number;
  amplitude: number;
  frequency: number;
  phase: number;
}

interface FloatingOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
}

export function RefinedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const wavePointsRef = useRef<WavePoint[]>([]);
  const orbsRef = useRef<FloatingOrb[]>([]);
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

    // Initialize subtle particles
    particlesRef.current = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.3 + 0.1,
    }));

    // Initialize holographic wave points
    wavePointsRef.current = Array.from({ length: 50 }, (_, i) => ({
      x: (canvas.width / 50) * i,
      y: canvas.height / 2,
      baseY: canvas.height / 2,
      amplitude: Math.random() * 30 + 20,
      frequency: Math.random() * 0.02 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }));

    // Initialize floating orbs
    orbsRef.current = Array.from({ length: 5 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 80 + 60,
      opacity: Math.random() * 0.1 + 0.05,
      hue: Math.random() * 60 + 180, // Blue to purple range
    }));

    const animate = (time: number) => {
      // Subtle fade instead of full clear
      ctx.fillStyle = 'rgba(12, 15, 26, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw refined grid with very low opacity
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.03)';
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

      // Draw ambient gradient around mouse (very subtle)
      const gradient = ctx.createRadialGradient(
        mousePos.x,
        mousePos.y,
        0,
        mousePos.x,
        mousePos.y,
        500
      );
      gradient.addColorStop(0, 'rgba(79, 195, 247, 0.08)');
      gradient.addColorStop(0.5, 'rgba(187, 134, 252, 0.04)');
      gradient.addColorStop(1, 'rgba(12, 15, 26, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update floating orbs
      orbsRef.current.forEach((orb) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce off edges
        if (orb.x < -orb.size || orb.x > canvas.width + orb.size) orb.vx *= -1;
        if (orb.y < -orb.size || orb.y > canvas.height + orb.size) orb.vy *= -1;

        const orbGradient = ctx.createRadialGradient(
          orb.x, orb.y, 0,
          orb.x, orb.y, orb.size
        );
        orbGradient.addColorStop(0, `hsla(${orb.hue}, 70%, 70%, ${orb.opacity})`);
        orbGradient.addColorStop(0.5, `hsla(${orb.hue}, 60%, 60%, ${orb.opacity * 0.5})`);
        orbGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = orbGradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw holographic waves
      wavePointsRef.current.forEach((point, index) => {
        const t = time * 0.0005;
        point.y = point.baseY + Math.sin(t + point.phase + index * point.frequency) * point.amplitude;
      });

      // Draw smooth wave line
      ctx.strokeStyle = 'rgba(79, 195, 247, 0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      wavePointsRef.current.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          const prevPoint = wavePointsRef.current[index - 1];
          const cpX = (prevPoint.x + point.x) / 2;
          const cpY = (prevPoint.y + point.y) / 2;
          ctx.quadraticCurveTo(prevPoint.x, prevPoint.y, cpX, cpY);
        }
      });
      ctx.stroke();

      // Draw second wave with different color
      ctx.strokeStyle = 'rgba(187, 134, 252, 0.1)';
      ctx.beginPath();
      wavePointsRef.current.forEach((point, index) => {
        const offset = Math.sin(time * 0.0003 + index * 0.02) * 20;
        if (index === 0) {
          ctx.moveTo(point.x, point.y + offset + 50);
        } else {
          const prevPoint = wavePointsRef.current[index - 1];
          const prevOffset = Math.sin(time * 0.0003 + (index - 1) * 0.02) * 20;
          const cpX = (prevPoint.x + point.x) / 2;
          const cpY = (prevPoint.y + prevOffset + 50 + point.y + offset + 50) / 2;
          ctx.quadraticCurveTo(prevPoint.x, prevPoint.y + prevOffset + 50, cpX, cpY);
        }
      });
      ctx.stroke();

      // Draw and update particles
      particlesRef.current.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle with soft glow
        const particleGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 4
        );
        particleGradient.addColorStop(0, `rgba(79, 195, 247, ${particle.opacity})`);
        particleGradient.addColorStop(1, 'rgba(79, 195, 247, 0)');
        
        ctx.fillStyle = particleGradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Draw subtle connections
        particlesRef.current.forEach((otherParticle, otherIndex) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150 && distance > 0) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(79, 195, 247, ${0.05 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      // Draw soft scanning line
      const scanLineY = (time / 20) % canvas.height;
      const scanGradient = ctx.createLinearGradient(0, scanLineY - 1, 0, scanLineY + 1);
      scanGradient.addColorStop(0, 'rgba(79, 195, 247, 0)');
      scanGradient.addColorStop(0.5, 'rgba(79, 195, 247, 0.15)');
      scanGradient.addColorStop(1, 'rgba(79, 195, 247, 0)');
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanLineY - 1, canvas.width, 2);

      // Draw corner accent elements (very subtle)
      const corners = [
        { x: 40, y: 40 },
        { x: canvas.width - 40, y: 40 },
        { x: 40, y: canvas.height - 40 },
        { x: canvas.width - 40, y: canvas.height - 40 },
      ];

      corners.forEach((corner, index) => {
        ctx.save();
        ctx.translate(corner.x, corner.y);
        ctx.rotate((time * 0.0002) + index * Math.PI / 2);
        
        ctx.strokeStyle = `rgba(${index % 2 === 0 ? '79, 195, 247' : '187, 134, 252'}, 0.15)`;
        ctx.lineWidth = 1.5;
        
        // Draw L-shape bracket
        ctx.beginPath();
        ctx.moveTo(-15, -15);
        ctx.lineTo(-15, -5);
        ctx.moveTo(-15, -15);
        ctx.lineTo(-5, -15);
        ctx.stroke();
        
        ctx.restore();
      });

      // Draw central subtle geometric shape
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      ctx.save();
      ctx.translate(
        centerX + Math.sin(time * 0.0003) * 80,
        centerY + Math.cos(time * 0.0003) * 80
      );
      ctx.rotate(time * 0.0001);
      
      ctx.strokeStyle = 'rgba(187, 134, 252, 0.08)';
      ctx.lineWidth = 1;
      
      // Draw hexagon
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const x = 60 * Math.cos(angle);
        const y = 60 * Math.sin(angle);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();
      
      ctx.restore();

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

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
      style={{ opacity: 1 }}
    />
  );
}
