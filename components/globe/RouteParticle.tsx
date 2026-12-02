import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

export function RouteParticle({ curve, color, offset, reducedMotion, activationDelay = 0 }: { curve: THREE.QuadraticBezierCurve3; color: string; offset: number; reducedMotion: boolean; activationDelay?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const animationStart = useRef<number | null>(null)
  const startPosition = useMemo(() => curve.getPointAt(0), [curve])
  const temporaryPosition = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    if (animationStart.current === null) animationStart.current = clock.elapsedTime
    const elapsed = clock.elapsedTime - animationStart.current - activationDelay
    if (reducedMotion || elapsed < 0) {
      ref.current.scale.setScalar(0)
      return
    }
    ref.current.scale.setScalar(1)
    const progress = (elapsed * 0.19 + offset) % 1
    curve.getPointAt(progress, temporaryPosition)
    ref.current.position.copy(temporaryPosition)
  })

  return <mesh ref={ref} position={startPosition} scale={0}>
    <sphereGeometry args={[0.032, 8, 8]} />
    <meshBasicMaterial color={color} toneMapped={false} />
  </mesh>
}
