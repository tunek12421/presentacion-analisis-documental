import { ScrollControls, Scroll, Text, Float, Sparkles, Stars, Ring } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";

const SectionTitle = ({ position, text, subtext, color }) => {
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text
          fontSize={0.6}
          position={[0, 0.3, 0]}
          color={color}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.05}
        >
          {text}
          <meshStandardMaterial emissive={color} emissiveIntensity={2} toneMapped={false} />
        </Text>
        {subtext && (
          <Text
            fontSize={0.22}
            position={[0, -0.7, 0]}
            color="#eeeeee"
            anchorX="center"
            anchorY="top"
            letterSpacing={0.01}
            maxWidth={6}
            lineHeight={1.3}
            textAlign="center"
          >
            {subtext}
            <meshStandardMaterial emissive="white" emissiveIntensity={0.4} />
          </Text>
        )}
      </Float>
    </group>
  );
};

const GeometricShape = ({ position, geometry, color }) => {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        {geometry}
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={1.5} 
          wireframe={true} 
        />
      </mesh>
    </Float>
  );
};

export default function Experience() {
  const { height } = useThree((state) => state.viewport);

  return (
    <>
      <color attach="background" args={["#050505"]} />
      
      {/* Ambiente */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={200} scale={12} size={4} speed={0.4} opacity={0.5} color="#00ffff" />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      <ScrollControls pages={6} damping={0.25}>
        <Scroll>
          
          {/* SECCIÓN 1: PORTADA */}
          <group position={[0, 0, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              <Text
                fontSize={0.6}
                position={[0, 1.5, 0]}
                color="#00ffff"
                anchorX="center"
                anchorY="middle"
                letterSpacing={0.05}
              >
                MODELOS EXPLICATIVOS
                <meshStandardMaterial emissive="#00ffff" emissiveIntensity={2} toneMapped={false} />
              </Text>
            </Float>
            
            {/* Nombres de integrantes */}
            <group position={[0, 0.5, 0]}>
              <Text fontSize={0.15} position={[0, 0, 0]} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
                Lujan Arispe Enrique
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={0.3} />
              </Text>
              <Text fontSize={0.15} position={[0, -0.22, 0]} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
                Lujan Arispe William
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={0.3} />
              </Text>
              <Text fontSize={0.15} position={[0, -0.44, 0]} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
                Mejillones Iraizos Andres
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={0.3} />
              </Text>
              <Text fontSize={0.15} position={[0, -0.66, 0]} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
                Mejillones Iraizos Rebeca
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={0.3} />
              </Text>
              <Text fontSize={0.15} position={[0, -0.88, 0]} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.02}>
                Villarroel Espinoza Gustavo Ernesto
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={0.3} />
              </Text>
            </group>
            
            <GeometricShape 
              position={[0, -1.8, -2]} 
              color="#00ffff" 
              geometry={<icosahedronGeometry args={[0.9, 0]} />} 
            />
          </group>

          {/* SECCIÓN 2: INTRODUCCIÓN */}
          <group position={[0, -height, 0]}>
            <SectionTitle 
              text="INTRODUCCIÓN" 
              subtext={"Objetivo de la Ciencia: Ir más allá de la descripción.\nResponder al '¿POR QUÉ?' subsumiendo\nlos hechos bajo leyes o principios."} 
              color="#00ffff" 
            />
          </group>

          {/* SECCIÓN 3: CAUSA Y LEY */}
          <group position={[0, -height * 2, 0]}>
            <Text fontSize={0.5} position={[0, 1.5, 0]} color="#ff00ff" anchorX="center" letterSpacing={0.05}>
              MODELOS FÍSICOS
              <meshStandardMaterial emissive="#ff00ff" emissiveIntensity={2} />
            </Text>
            <Text fontSize={0.2} position={[0, 0.9, 0]} color="#dddddd" anchorX="center" textAlign="center">
              (Causalidad y Leyes)
            </Text>
            
            {/* Causal */}
            <GeometricShape 
              position={[-1.8, -0.5, 0]} 
              color="#ff00ff" 
              geometry={<boxGeometry args={[0.9, 0.9, 0.9]} />} 
            />
            <Text fontSize={0.28} position={[-1.8, -1.5, 0]} color="white" anchorX="center" letterSpacing={0.03}>
              CAUSAL
              <meshStandardMaterial emissive="white" emissiveIntensity={0.5} />
            </Text>
            <Text fontSize={0.16} position={[-1.8, -1.9, 0]} color="#aaaaaa" anchorX="center" maxWidth={2.5} textAlign="center" lineHeight={1.2}>
              {"Relación Causa → Efecto\nEj: Calor dilata metal"}
            </Text>
            
            {/* Nomológico */}
            <GeometricShape 
              position={[1.8, -0.5, 0]} 
              color="#aa00ff" 
              geometry={<dodecahedronGeometry args={[0.6]} />} 
            />
            <Text fontSize={0.28} position={[1.8, -1.5, 0]} color="white" anchorX="center" letterSpacing={0.03}>
              NOMOLÓGICO
              <meshStandardMaterial emissive="white" emissiveIntensity={0.5} />
            </Text>
            <Text fontSize={0.16} position={[1.8, -1.9, 0]} color="#aaaaaa" anchorX="center" maxWidth={2.5} textAlign="center" lineHeight={1.2}>
              {"Deductivo\nBasado en Leyes Universales"}
            </Text>
          </group>

          {/* SECCIÓN 4: SISTEMA Y ORIGEN */}
          <group position={[0, -height * 3, 0]}>
            <SectionTitle 
              text="SISTEMA Y EVOLUCIÓN" 
              subtext={"Usados en Biología y Sociología\npara entender organismos y sociedades."} 
              color="#ffaa00" 
            />
            <group position={[0, -1.8, 0]}>
              {/* Funcional */}
              <GeometricShape 
                position={[-2.5, 0, 0]} 
                color="#ff8800" 
                geometry={<cylinderGeometry args={[0.35, 0.35, 1.4, 32]} />} 
              />
              <Text fontSize={0.25} position={[-2.5, 1.3, 0]} color="white" anchorX="center" letterSpacing={0.03}>
                FUNCIONAL
                <meshStandardMaterial emissive="#ff8800" emissiveIntensity={1} />
              </Text>
              <Text fontSize={0.16} position={[-2.5, -1.2, 0]} color="#cccccc" anchorX="center" maxWidth={2} textAlign="center">
                {"Rol dentro\ndel sistema"}
              </Text>
              
              {/* Genético */}
              <GeometricShape 
                position={[2.5, 0, 0]} 
                color="#ffcc00" 
                geometry={<cylinderGeometry args={[0.35, 0.35, 1.4, 32]} />} 
              />
              <Text fontSize={0.25} position={[2.5, 1.3, 0]} color="white" anchorX="center" letterSpacing={0.03}>
                GENÉTICO
                <meshStandardMaterial emissive="#ffcc00" emissiveIntensity={1} />
              </Text>
              <Text fontSize={0.16} position={[2.5, -1.2, 0]} color="#cccccc" anchorX="center" maxWidth={2} textAlign="center">
                {"Origen\nhistórico"}
              </Text>
            </group>
          </group>

          {/* SECCIÓN 5: INTENCIONALIDAD */}
          <group position={[0, -height * 4, 0]}>
            <SectionTitle 
              text="INTENCIONALIDAD" 
              subtext={"Modelo Teleológico (Ciencias Humanas).\nLos hechos ocurren por la voluntad del sujeto."} 
              color="#00ff00" 
            />
            <Float speed={2} position={[0, -1, 0]}>
              <group>
                {/* Motivos */}
                <GeometricShape 
                  position={[-2.2, 0, 0]} 
                  color="#00ff00" 
                  geometry={<octahedronGeometry args={[0.5]} />} 
                />
                <Text fontSize={0.35} position={[-2.2, -0.9, 0]} color="#00ff00" anchorX="center" letterSpacing={0.03}>
                  MOTIVOS
                  <meshStandardMaterial emissive="#00ff00" emissiveIntensity={2} />
                </Text>
                
                {/* Metas */}
                <GeometricShape 
                  position={[0, 0, 0]} 
                  color="#00ff88" 
                  geometry={<octahedronGeometry args={[0.5]} />} 
                />
                <Text fontSize={0.35} position={[0, -0.9, 0]} color="#00ff88" anchorX="center" letterSpacing={0.03}>
                  METAS
                  <meshStandardMaterial emissive="#00ff88" emissiveIntensity={2} />
                </Text>
                
                {/* Fines */}
                <GeometricShape 
                  position={[2.2, 0, 0]} 
                  color="#00ffaa" 
                  geometry={<octahedronGeometry args={[0.5]} />} 
                />
                <Text fontSize={0.35} position={[2.2, -0.9, 0]} color="#00ffaa" anchorX="center" letterSpacing={0.03}>
                  FINES
                  <meshStandardMaterial emissive="#00ffaa" emissiveIntensity={2} />
                </Text>
              </group>
            </Float>
          </group>

          {/* SECCIÓN 6: CONCLUSIÓN */}
          <group position={[0, -height * 5, 0]}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              <Text
                fontSize={0.6}
                position={[0, 0.8, 0]}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                letterSpacing={0.05}
              >
                CONCLUSIÓN
                <meshStandardMaterial emissive="#ffffff" emissiveIntensity={2} toneMapped={false} />
              </Text>
              <Text
                fontSize={0.22}
                position={[0, -0.1, 0]}
                color="#00ffff"
                anchorX="center"
                anchorY="top"
                letterSpacing={0.01}
                maxWidth={6}
                lineHeight={1.3}
                textAlign="center"
              >
                {"No hay un único modelo válido.\nElegimos el modelo según el objeto de estudio\n(Átomos vs Personas)."}
                <meshStandardMaterial emissive="#00ffff" emissiveIntensity={1.2} />
              </Text>
            </Float>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
              <group position={[0, -1.8, -1]}>
                {/* Anillos orbitales */}
                <Ring args={[1.2, 1.35, 32]} rotation={[Math.PI / 2, 0, 0]}>
                  <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
                </Ring>
                <Ring args={[1.5, 1.65, 32]} rotation={[Math.PI / 3, 0, Math.PI / 4]}>
                  <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1.5} />
                </Ring>
                
                {/* Esfera central */}
                <mesh position={[0, 0, 0]}>
                  <sphereGeometry args={[0.6, 32, 32]} />
                  <meshStandardMaterial color="black" wireframe />
                </mesh>
              </group>
            </Float>
          </group>

        </Scroll>
      </ScrollControls>
    </>
  );
}
