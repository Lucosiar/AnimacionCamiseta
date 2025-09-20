// src/components/ShirtScene.jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import React, { Suspense } from 'react';
import { Model as Cami } from "./Cami";

// Componente de fallback para el Suspense
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="yellow" />
    </mesh>
  );
}

// Cubo de referencia para verificar que Three.js funciona
function TestCube() {
  return (
    <mesh position={[2, 0, 0]}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="cyan" />
    </mesh>
  );
}

export default function ShirtScene() {
  return (
    <div className="h-screen w-screen bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1} color="white" />
        <directionalLight position={[-5, 5, 5]} intensity={0.5} />

        {/* Cubo de prueba - deberías ver esto en cyan 
        <TestCube />*/}

        {/* Tu modelo con Suspense - PRUEBA DIFERENTES ESCALAS */}
<Suspense fallback={<LoadingFallback />}>
  <Cami scale={0.01} position={[2, 0, 0]} />
</Suspense>
        
        {/* Versión alternativa con escala fija */}
        <Suspense fallback={null}>
          <group scale={[0.001, 0.001, 0.001]} position={[-3, 0, 0]}>
            <Cami />
          </group>
        </Suspense>

        <Environment
          files="/hdris/nebulosa.hdr"
          background={true}
        />

        <OrbitControls 
          enableZoom={true} 
          enablePan={true}
          minDistance={1}
          maxDistance={10}
        />
      </Canvas>
      
      {/* Panel de información */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        background: 'rgba(0,0,0,0.7)',
        color: 'white',
        padding: '10px',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}>
        <div>Debug Info:</div>
        <div>- ¿Ves un cubo cyan? = Three.js funciona</div>
        <div>- ¿Ves un cubo amarillo? = Modelo cargando</div>
        <div>- Revisa la consola del navegador</div>
        <div>- Usa zoom/pan para explorar</div>
      </div>
    </div>
  );
}