import { useEffect, useState } from "react";

// líneas de texto, fuera del componente
const lines = [
  "> Cargando sistema...",
  "> Conectando a servidor...",
  "> Preparando drop...",
];

export default function Loading({ onFinish }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [typedLines, setTypedLines] = useState([""]);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (currentLine < lines.length) {
      if (charIndex < lines[currentLine].length) {
        const timeout = setTimeout(() => {
          setTypedLines((prev) => {
            const newLines = [...prev];
            newLines[currentLine] += lines[currentLine][charIndex];
            return newLines;
          });
          setCharIndex((prev) => prev + 1);
        }, 50); // velocidad escritura
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setTypedLines((prev) => [...prev, ""]);
          setCurrentLine((prev) => prev + 1);
          setCharIndex(0);
        }, 400); // pausa entre líneas
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        onFinish();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentLine, onFinish]);

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black text-yellow-400 font-mono text-lg">
      <div className="text-left">
        {typedLines.map((line, i) => (
          <div key={i} className="flex">
            <span>{line}</span>
            {/* cursor solo en la última línea mientras escribe */}
            {i === typedLines.length - 1 && currentLine < lines.length && (
              <span className="animate-pulse">█</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}