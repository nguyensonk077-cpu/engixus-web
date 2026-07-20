import React, { useEffect, useRef } from "react";

export default function SemiconductorBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Particle class for moving electrons along circuit paths
    class Electron {
      x: number;
      y: number;
      speed: number;
      targetX: number;
      targetY: number;
      color: string;
      size: number;
      progress: number = 0;
      path: { x: number; y: number }[] = [];

      constructor() {
        this.reset();
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 0.01 + 0.003;
        this.color = Math.random() > 0.5 ? "rgba(129, 140, 248, 0.8)" : "rgba(168, 85, 247, 0.8)"; // indigo vs purple
      }

      reset() {
        // Pick a random starting node on the grid
        const gridX = Math.floor(Math.random() * 10) * (width / 10);
        const gridY = Math.floor(Math.random() * 10) * (height / 10);
        this.x = gridX;
        this.y = gridY;
        this.progress = 0;

        // Create a random path on the circuit lines
        this.path = [{ x: this.x, y: this.y }];
        let currX = this.x;
        let currY = this.y;

        for (let i = 0; i < 3; i++) {
          const dir = Math.random() > 0.5 ? "horizontal" : "vertical";
          if (dir === "horizontal") {
            currX += (Math.random() > 0.5 ? 1 : -1) * (width / 10);
          } else {
            currY += (Math.random() > 0.5 ? 1 : -1) * (height / 10);
          }
          this.path.push({ x: currX, y: currY });
        }
      }

      update() {
        this.progress += this.speed;
        if (this.progress >= this.path.length - 1) {
          this.reset();
          return;
        }

        const segmentIndex = Math.floor(this.progress);
        const segmentProgress = this.progress % 1;
        const p1 = this.path[segmentIndex];
        const p2 = this.path[segmentIndex + 1];

        if (p1 && p2) {
          this.x = p1.x + (p2.x - p1.x) * segmentProgress;
          this.y = p1.y + (p2.y - p1.y) * segmentProgress;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.shadowColor = this.color;
        c.shadowBlur = 8;
        c.fill();
        c.shadowBlur = 0; // reset
      }
    }

    // Floating passive light particles
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      dAlpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.dAlpha = (Math.random() - 0.5) * 0.01;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha += this.dAlpha;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (this.alpha < 0.1 || this.alpha > 0.6) {
          this.dAlpha *= -1;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(147, 197, 253, ${this.alpha})`; // subtle cyan/blue
        c.fill();
      }
    }

    const electrons: Electron[] = Array.from({ length: 15 }, () => new Electron());
    const particles: Particle[] = Array.from({ length: 30 }, () => new Particle());

    // Resize handler
    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      electrons.forEach(e => e.reset());
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener("resize", handleResize);

    // Main draw loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Silicon Wafer Grid (neon laser blueprint style)
      ctx.strokeStyle = "rgba(99, 102, 241, 0.08)"; // brighter indigo laser lines
      ctx.lineWidth = 1;

      const gridSize = Math.min(width, height) / 10;
      
      // Draw grid lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw circular wafer outlines (glowing silicon)
      ctx.strokeStyle = "rgba(236, 72, 153, 0.08)"; // glowing pink/magenta
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width * 0.3, height * 0.5, 180, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(168, 85, 247, 0.08)"; // glowing violet
      ctx.beginPath();
      ctx.arc(width * 0.8, height * 0.3, 120, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Draw circuit connections with subtle laser shadows
      ctx.strokeStyle = "rgba(129, 140, 248, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Draw standard blueprint paths
      for (let i = 1; i < 10; i += 2) {
        ctx.moveTo(i * (width / 10), 0);
        ctx.lineTo(i * (width / 10), height);

        ctx.moveTo(0, i * (height / 10));
        ctx.lineTo(width, i * (height / 10));
      }
      ctx.stroke();

      // Draw junction pins/squares (high-intensity nodes)
      for (let i = 1; i < 10; i += 2) {
        for (let j = 1; j < 10; j += 2) {
          if ((i + j) % 3 === 0) {
            ctx.fillStyle = "rgba(168, 85, 247, 0.4)";
            ctx.shadowColor = "rgba(168, 85, 247, 0.8)";
            ctx.shadowBlur = 6;
            ctx.fillRect(i * (width / 10) - 2.5, j * (height / 10) - 2.5, 5, 5);
            ctx.shadowBlur = 0; // reset
          }
        }
      }

      // 4. Update and draw Electrons flowing along the grid paths (laser pulses)
      electrons.forEach((electron) => {
        electron.update();
        electron.draw(ctx);
      });

      // 5. Update and draw slow floating Particles (starry deep space dust)
      particles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div id="semiconductor-canvas-root" className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dynamic flowing CSS gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-[#0a0f24] to-[#140b29]" />
      
      {/* Light glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: "10s" }} />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: "14s" }} />
      
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />
    </div>
  );
}
