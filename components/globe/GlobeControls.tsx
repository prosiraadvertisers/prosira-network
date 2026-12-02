import { OrbitControls } from "@react-three/drei"

export function GlobeControls({ compact }: { compact: boolean }) {
  return <OrbitControls
    enablePan={false}
    enableZoom={!compact}
    rotateSpeed={0.45}
    minPolarAngle={Math.PI * 0.22}
    maxPolarAngle={Math.PI * 0.78}
    minDistance={4.9}
    maxDistance={8.8}
    enableDamping
    dampingFactor={0.08}
  />
}
