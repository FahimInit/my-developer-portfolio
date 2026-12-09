'use client';

export function LightingRig() {
  return (
    <>
      <color attach="background" args={['#dbe7f3']} />
      <fog attach="fog" args={['#dbe7f3', 32, 76]} />
      <hemisphereLight args={['#ffffff', '#d8d3c8', 1.55]} />
      <directionalLight position={[14, 24, 16]} intensity={1.45} color="#fffaf0" />
      <directionalLight position={[-12, 14, -10]} intensity={0.55} color="#dceafe" />

      {/* Soft warm indoor mall ceiling bounce lights */}
      <pointLight position={[8.6, 3.6, 3.8]} intensity={1.9} distance={12} color="#fff8eb" />
      <pointLight position={[-4.2, 3.8, 0.6]} intensity={1.8} distance={12} color="#fff8eb" />
      <pointLight position={[4.2, 3.8, 0.6]} intensity={1.8} distance={12} color="#fff8eb" />
    </>
  );
}
