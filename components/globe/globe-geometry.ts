import * as THREE from "three"

export const EARTH_RADIUS = 2
export const NETWORK_ROUTE_ALTITUDE = 0.025

export function pointOnEarth(latitude: number, longitude: number, altitude = 0) {
  const lat = THREE.MathUtils.degToRad(latitude)
  const lon = THREE.MathUtils.degToRad(longitude)
  const radius = EARTH_RADIUS + altitude
  // SphereGeometry maps longitude -180° to its u=0 seam.
  return new THREE.Vector3(
    radius * Math.cos(lat) * Math.cos(lon),
    radius * Math.sin(lat),
    -radius * Math.cos(lat) * Math.sin(lon),
  )
}

export function rotationYToFaceLocation(latitude: number, longitude: number) {
  const position = pointOnEarth(latitude, longitude)
  const angle = Math.atan2(-position.x, position.z)
  return angle < 0 ? angle + Math.PI * 2 : angle
}
