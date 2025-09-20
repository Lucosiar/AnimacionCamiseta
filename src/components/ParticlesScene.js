import { useEffect, useRef } from "react";

export default function ParticlesScene() {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  // Config inicial partículas
  const createParticles = (ctx, width, height) => {
    const arr = [];
    for (let i = 0; i < 400; i++) {
      arr.push({
        x: width / 2,
        y: height / 2,
        radius: Math.random() * 3 + 2,
        color: "yellow",
        angle: Math.random() * Math.PI * 2,
        distance: Math.random() * 200,
        targetX: width / 2 + (Math.random() - 0.5) * 400,
        targetY: height / 2 + (Math.random() - 0.5) * 100,
      });
    }
    particles.current = arr;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    createParticles(ctx, width, height);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createParticles(ctx, width, height);
    };

    window.addEventListener("resize", handleResize);

    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);

    function animate() {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, width, height);

      particles.current.forEach((p) => {
        let progress = Math.min(scrollY / 500, 1); // scroll controla animación
        const x = p.x + Math.cos(p.angle) * p.distance * progress;
        const y = p.y + Math.sin(p.angle) * p.distance * progress;

        // interpolamos hacia el target (formar letras)
        const finalX = p.targetX;
        const finalY = p.targetY;

        const drawX = x * (1 - progress) + finalX * progress;
        const drawY = y * (1 - progress) + finalY * progress;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-[200vh] block" />;
}
