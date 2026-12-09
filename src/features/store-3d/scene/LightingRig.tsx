'use client';

export function LightingRig() {
  return (
    <>
      <color attach="background" args={['#0f1217']} />
      <fog attach="fog" args={['#0f1217', 22, 46]} />
      <hemisphereLight args={['#e2e8f0', '#12161d', 1.05]} />
      <directionalLight position={[8, 16, 10]} intensity={1.15} color="#f8fafc" />
      <directionalLight position={[-10, 9, -8]} intensity={0.35} color="#94a3b8" />
    </>
  );
}
