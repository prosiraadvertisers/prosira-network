import { INDIA_ORIGIN } from "@/data/countries"
import { rotationYToFaceLocation } from "./globe-geometry"

export const INDIA_CENTERED_ROTATION_Y = rotationYToFaceLocation(
  INDIA_ORIGIN.latitude,
  INDIA_ORIGIN.longitude,
)

export const sceneMotion = {
  zoom: 6.45,
  scale: 1,
  indiaGlow: 0.15,
  routeGlow: 0.55,
  zonesReveal: 0,
  journeyProgress: 0,
  rotationX: 0.035,
  rotationY: INDIA_CENTERED_ROTATION_Y,
}
