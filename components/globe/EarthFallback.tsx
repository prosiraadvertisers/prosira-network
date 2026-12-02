export function EarthFallback({ label }: { label: string }) {
  return <div className="earth-fallback" role="img" aria-label={label}>
    <span className="earth-fallback-network" aria-hidden="true">
      <span className="earth-fallback-route fallback-route-one" />
      <span className="earth-fallback-route fallback-route-two" />
      <span className="earth-fallback-route fallback-route-three" />
      <span className="earth-fallback-endpoint fallback-endpoint-one" />
      <span className="earth-fallback-endpoint fallback-endpoint-two" />
      <span className="earth-fallback-endpoint fallback-endpoint-three" />
      <span className="earth-fallback-india"><i />INDIA<small>NETWORK ORIGIN</small></span>
    </span>
  </div>
}
