import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";
import { Suspense } from "react";
import './App.css'

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "black", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>
      
      {/* Indicador de Scroll */}
      <div style={{
        position: 'fixed', 
        bottom: '50px', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        color: 'white', 
        fontFamily: 'Arial, sans-serif',
        fontSize: '14px',
        opacity: 0.7,
        pointerEvents: 'none',
        textAlign: 'center',
        zIndex: 1000,
        animation: 'pulse 2s ease-in-out infinite'
      }}>
        <p style={{ margin: 0, textShadow: '0 0 10px rgba(0,255,255,0.5)' }}>
          ▼ DESPLÁZATE PARA EXPLORAR ▼
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
      `}</style>
    </div>
  )
}

export default App
