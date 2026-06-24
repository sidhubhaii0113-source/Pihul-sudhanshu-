import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  fadeSpeed: number;
  type: "heart" | "petal" | "star";
  color: string;
  swayAmount: number;
  swaySpeed: number;
  swayOffset: number;
}

export default function HeartCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 60;

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Color definitions
    const petalColors = [
      "rgba(179, 0, 0, 0.7)",    // Primary deep red
      "rgba(140, 0, 0, 0.6)",    // Crimson
      "rgba(217, 83, 79, 0.5)",   // Soft rose red
      "rgba(255, 105, 180, 0.4)", // Hot pink blush
    ];

    const heartColors = [
      "rgba(179, 0, 0, 0.6)",    // Brand red
      "rgba(255, 50, 50, 0.5)",   // Vibrant red
      "rgba(255, 182, 193, 0.5)", // Light pink
    ];

    const createParticle = (initBottom = false): Particle => {
      const typeRand = Math.random();
      let type: "heart" | "petal" | "star" = "star";
      if (typeRand < 0.25) {
        type = "heart";
      } else if (typeRand < 0.65) {
        type = "petal";
      }

      const size = type === "heart" ? Math.random() * 12 + 6 : type === "petal" ? Math.random() * 16 + 8 : Math.random() * 2 + 1;
      const x = Math.random() * canvas.width;
      
      // If initBottom is true, spawn at bottom (for upward floating hearts), else spawn anywhere or top
      let y = Math.random() * canvas.height;
      if (initBottom) {
        y = type === "heart" ? canvas.height + 20 : -20;
      }

      // Physics
      let speedY = 0;
      let speedX = 0;
      if (type === "heart") {
        speedY = -(Math.random() * 0.8 + 0.4); // Float up
        speedX = (Math.random() - 0.5) * 0.3;
      } else if (type === "petal") {
        speedY = Math.random() * 1.0 + 0.5;    // Fall down
        speedX = Math.random() * 0.5 - 0.1;     // Slight drift to right
      } else {
        // Stars just sit or drift super slowly
        speedY = (Math.random() - 0.5) * 0.05;
        speedX = (Math.random() - 0.5) * 0.05;
      }

      const color = type === "heart" 
        ? heartColors[Math.floor(Math.random() * heartColors.length)]
        : type === "petal"
        ? petalColors[Math.floor(Math.random() * petalColors.length)]
        : "rgba(255, 255, 255, " + (Math.random() * 0.5 + 0.2) + ")";

      return {
        x,
        y,
        size,
        speedY,
        speedX,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: type === "star" ? Math.random() * 0.7 + 0.3 : Math.random() * 0.6 + 0.4,
        fadeSpeed: type === "heart" ? Math.random() * 0.001 + 0.0005 : 0,
        type,
        color,
        swayAmount: type === "petal" ? Math.random() * 2 + 1 : Math.random() * 1.5,
        swaySpeed: Math.random() * 0.02 + 0.005,
        swayOffset: Math.random() * Math.PI * 2,
      };
    };

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(false));
    }

    // Drawing helpers
    const drawHeart = (x: number, y: number, size: number, opacity: number, color: string, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      
      // Shift origin to center of heart
      const hX = -size / 2;
      const hY = -size / 2;

      ctx.moveTo(hX + size / 2, hY + size / 5);
      ctx.bezierCurveTo(hX + size / 2, hY, hX, hY, hX, hY + size / 3);
      ctx.bezierCurveTo(hX, hY + (size * 2) / 3, hX + size / 2, hY + size, hX + size / 2, hY + size);
      ctx.bezierCurveTo(hX + size / 2, hY + size, hX + size, hY + (size * 2) / 3, hX + size, hY + size / 3);
      ctx.bezierCurveTo(hX + size, hY, hX + size / 2, hY, hX + size / 2, hY + size / 5);

      ctx.fillStyle = color.replace(/[\d.]+\)$/, `${opacity})`);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (x: number, y: number, size: number, opacity: number, color: string, angle: number, sway: number) => {
      ctx.save();
      ctx.translate(x + sway, y);
      ctx.rotate(angle);
      ctx.beginPath();
      
      // Draw organic curved petal leaf
      ctx.moveTo(0, -size / 2);
      ctx.quadraticCurveTo(size / 2, -size / 2, size / 3, size / 2);
      ctx.quadraticCurveTo(0, size, -size / 3, size / 2);
      ctx.quadraticCurveTo(-size / 2, -size / 2, 0, -size / 2);

      // Gradient for realistic depth
      const grad = ctx.createLinearGradient(0, -size/2, 0, size);
      grad.addColorStop(0, color.replace(/[\d.]+\)$/, `${opacity * 1.2})`));
      grad.addColorStop(1, "rgba(100, 0, 0, " + (opacity * 0.8) + ")");

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x: number, y: number, size: number, opacity: number, color: string) => {
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = color.replace(/[\d.]+\)$/, `${opacity})`);
      ctx.fill();
    };

    // Animation Loop
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft ambient background red light
      const radialGrad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        10,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.8
      );
      radialGrad.addColorStop(0, "rgba(25, 0, 0, 0.35)");
      radialGrad.addColorStop(0.5, "rgba(5, 1, 1, 0.1)");
      radialGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = radialGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render & Update Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Increment sway offset
        p.swayOffset += p.swaySpeed;
        const sway = Math.sin(p.swayOffset) * p.swayAmount;

        if (p.type === "heart") {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.swayOffset) * 0.15;
          p.rotation += p.rotationSpeed;
          p.opacity -= p.fadeSpeed;
          drawHeart(p.x, p.y, p.size, p.opacity, p.color, p.rotation);
        } else if (p.type === "petal") {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.swayOffset) * 0.25;
          p.rotation += p.rotationSpeed;
          drawPetal(p.x, p.y, p.size, p.opacity, p.color, p.rotation, sway);
        } else {
          // Twinkle stars
          p.opacity += (Math.random() - 0.5) * 0.05;
          if (p.opacity < 0.1) p.opacity = 0.1;
          if (p.opacity > 0.8) p.opacity = 0.8;
          p.x += p.speedX;
          p.y += p.speedY;
          drawStar(p.x, p.y, p.size, p.opacity, p.color);
        }

        // Bounds checks - recycle dead particles
        let outOfBounds = false;
        if (p.type === "heart") {
          if (p.y < -20 || p.opacity <= 0 || p.x < -20 || p.x > canvas.width + 20) {
            outOfBounds = true;
          }
        } else if (p.type === "petal") {
          if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
            outOfBounds = true;
          }
        } else {
          // Stars out of bounds
          if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
            outOfBounds = true;
          }
        }

        if (outOfBounds) {
          particles[i] = createParticle(true);
        }
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="heart-petal-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
