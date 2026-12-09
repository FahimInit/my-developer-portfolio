'use client';

export function LightingRig() {
  return (
    <>
      <color attach="background" args={['#0c0f15']} />
      <fog attach="fog" args={['#0c0f15', 26, 66]} />
      <hemisphereLight args={['#e2e8f0', '#12161d', 1.1]} />
      <directionalLight position={[10, 18, 12]} intensity={1.2} color="#f8fafc" />
      <directionalLight position={[-12, 10, -10]} intensity={0.4} color="#94a3b8" />

      {/* Warm cash counter accent light & cool aisle fill lights (no shadow maps) */}
      <pointLight position={[8.6, 3.2, 3.8]} intensity={3.5} distance={9} color="#fbbf24" />
      <pointLight position={[-4.2, 3.4, 0.6]} intensity={2.4} distance={10} color="#e2e8f0" />
      <pointLight position={[4.2, 3.4, 0.6]} intensity={2.4} distance={10} color="#e2e8f0" />
    </>
  );
}
