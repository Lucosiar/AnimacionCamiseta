import { useEffect, useState } from "react";

export default function MainScene() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="h-[200vh] w-full bg-black relative overflow-hidden">
      {/* Mancha amarilla difusa */}
      <div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          background: "yellow",
          filter: "blur(150px)",
          left: "calc(50% - 200px)",
          top: `${100 + scroll * 0.5}px`, // se mueve con el scroll
          transition: "top 0.1s linear",
        }}
      />

      {/* Texto */}
      <h1
        className="fixed top-1/2 left-1/2 text-6xl md:text-8xl font-extrabold text-yellow-400 tracking-widest"
        style={{
          transform: "translate(-50%, -50%)",
          opacity: Math.min(scroll / 200, 1), // aparece con scroll
        }}
      >
        IMPORT WEAR
      </h1>
    </div>
  );
}
