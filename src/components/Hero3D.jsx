import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, ScrollControls, Scroll, useScroll, Environment } from '@react-three/drei';
import * as THREE from 'three';

const SceneContent = () => {
  const scroll = useScroll();
  const groupRef = useRef();
  const artistRef = useRef();

  useFrame((state) => {
    const offset = scroll.offset;
    
    if (groupRef.current) {
      groupRef.current.position.x = -offset * 20;
    }

    if (artistRef.current) {
      artistRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 3D Artist Indicator */}
      <mesh ref={artistRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#EECFFE" wireframe />
      </mesh>

      <Text position={[0, 2, 0]} fontSize={0.8} color="#EECFFE">
        KRITIFY
      </Text>

      {/* Narrative Points */}
      <mesh position={[10, -1, -2]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#EECFFE" opacity={0.5} transparent />
      </mesh>

      <mesh position={[20, 0, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#EECFFE" />
      </mesh>
    </group>
  );
};

const Hero3D = () => {
  return (
    <div className="hero-wrapper" style={{ height: '400vh', width: '100vw', background: 'var(--bg-primary)' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1} />
          <pointLight position={[10, 10, 10]} />
          <Environment preset="city" />
          
          <ScrollControls pages={4} damping={0.2}>
            <SceneContent />
            <Scroll html>
              <div style={{ width: '400vw', display: 'flex' }}>
                <section style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="glass" style={{ padding: '3rem', borderRadius: '30px', textAlign: 'center', border: '2px solid #EECFFE' }}>
                    <h1 style={{ fontSize: '4rem', color: '#EECFFE' }}>The Journey of a Stroke</h1>
                    <p style={{ color: '#EECFFE' }}>Scroll to explore the art of India.</p>
                  </div>
                </section>
                <section style={{ width: '100vw', height: '100vh', padding: '5%' }}>
                    <h2 style={{ color: '#EECFFE' }}>Traditional Roots</h2>
                </section>
                <section style={{ width: '100vw', height: '100vh', padding: '5%' }}>
                    <h2 style={{ color: '#EECFFE' }}>Digital Evolution</h2>
                </section>
                <section style={{ width: '100vw', height: '100vh', padding: '5%', textAlign: 'center' }}>
                    <h1 style={{ color: '#EECFFE' }}>Marketplace Live</h1>
                    <button style={{ 
                        background: '#EECFFE', 
                        padding: '1rem 3rem', 
                        borderRadius: '50px',
                        border: 'none',
                        color: 'black',
                        fontWeight: 'bold',
                        marginTop: '2rem'
                    }}>Start Collecting</button>
                </section>
              </div>
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Hero3D;
