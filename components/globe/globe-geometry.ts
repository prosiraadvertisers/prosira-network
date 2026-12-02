import * as THREE from "three"

export const EARTH_RADIUS = 2

export function pointOnEarth(latitude: number, longitude: number, altitude = 0) {
  const lat = THREE.MathUtils.degToRad(latitude)
  const lon = THREE.MathUtils.degToRad(longitude)
  const radius = EARTH_RADIUS + altitude
  return new THREE.Vector3(
    -radius * Math.cos(lat) * Math.sin(lon),
    radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.cos(lon),
  )
}
