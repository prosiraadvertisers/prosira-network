import { Stars } from "@react-three/drei"

interface GlobeEnvironmentProps {
  reducedMotion: boolean
  compact: boolean
}

export function GlobeEnvironment({ reducedMotion, compact }: GlobeEnvironmentProps) {
  return <>
    <ambientLight intensity={1.35} />
    <directionalLight position={[-4, 3, 6]} intensity={2.3} color="#c6edff" />
    <pointLight position={[3, -1, 4]} intensity={24} distance={12} color="#38bdf8" />
    <Stars radius={95} depth={46} count={compact ? 150 : 280} factor={3.4} saturation={0.55} fade speed={reducedMotion ? 0 : 0.16} />
  </>
}
