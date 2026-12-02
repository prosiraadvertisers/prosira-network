"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, ChevronDown, Search } from "lucide-react"
import { GlobeBackground } from "@/components/globe/GlobeBackground"
import { tradeCountries, INDIA_ORIGIN, type GlobalRegion } from "@/data/countries"
import { regions } from "@/data/regions"

export function GlobalCommunityExplorer() {
  const [region, setRegion] = useState<GlobalRegion>("Asia Pacific")
  const [query, setQuery] = useState("")
  const [selectedName, setSelectedName] = useState("Singapore")
  const visibleCountries = useMemo(() => tradeCountries.filter((country) => country.region === region && country.name.toLowerCase().includes(query.trim().toLowerCase())), [region, query])
  const selectedCountry = visibleCountries.find((country) => country.name === selectedName) ?? visibleCountries[0]
  const activeRegion = regions.find((item) => item.name === region)!
  const formatCoordinate = (value: number, positive: string, negative: string) => `${Math.abs(value).toFixed(4)}° ${value >= 0 ? positive : negative}`

  return <div className="community-explorer">
    <div className="community-explorer-head">
      <div><p className="eyebrow"><span className="eyebrow-line" /> EXPLORE THE NETWORK</p><h2>Choose a region.<br /><span>Start a conversation.</span></h2></div>
      <p className="section-intro">Select a region or search for a market. Routes are illustrative connections from India—not a directory of confirmed DoExim chapters, offices or participants.</p>
    </div>

    <div className="community-map-panel" aria-label="Illustrative 3D network map showing India as the central origin">
      <GlobeBackground />
      <div className="community-map-orbit" data-active-region={region} aria-hidden="true"><span className="orbit-ring orbit-ring-one" /><span className="orbit-ring orbit-ring-two" /><span className="map-origin-node"><i />INDIA</span><span className={`map-destination-node node-east ${region === "Asia Pacific" ? "is-region-active" : ""}`}>ASIA PACIFIC</span><span className={`map-destination-node node-west ${region === "Europe" ? "is-region-active" : ""}`}>EUROPE</span><span className={`map-destination-node node-north ${region === "North America" ? "is-region-active" : ""}`}>NORTH AMERICA</span><span className={`map-destination-node node-south ${region === "Middle East & Africa" ? "is-region-active" : ""}`}>MIDDLE EAST<br />&amp; AFRICA</span><span className={`map-destination-node node-latin ${region === "Latin America" ? "is-region-active" : ""}`}>LATIN AMERICA</span></div>
      <div className="map-panel-caption"><span><i /> INDIA IS THE NETWORK ORIGIN</span><span>20.5937° N · 78.9629° E</span></div>
    </div>

    <div className="community-selector">
      <div className="region-tabs" role="tablist" aria-label="Global regions">{regions.map((item, index) => <button id={`global-region-${index}`} key={item.name} type="button" role="tab" tabIndex={region === item.name ? 0 : -1} aria-selected={region === item.name} aria-controls="region-country-panel" onClick={() => { setRegion(item.name); setQuery("") }} onKeyDown={(event) => {
        const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? regions.length - 1 : event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % regions.length : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index - 1 + regions.length) % regions.length : -1
        if (nextIndex < 0) return
        event.preventDefault()
        setRegion(regions[nextIndex].name)
        setQuery("")
        document.getElementById(`global-region-${nextIndex}`)?.focus()
      }}>{item.name}</button>)}</div>
      <section className="region-country-panel" id="region-country-panel" role="tabpanel" aria-label={`${region} markets`}>
        <details className="region-summary" open>
          <summary className="region-summary-toggle"><span className="article-index">REGION 0{regions.findIndex((item) => item.name === region) + 1} / 05 · {region.toUpperCase()}</span><ChevronDown size={15} aria-hidden="true" /></summary>
          <h3>{region}</h3><p>{activeRegion.description}</p><span className="region-focus">{activeRegion.focus}</span>
        </details>
        <label className="country-search"><span className="sr-only">Search countries in {region}</span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this region" /></label>
        <div className="country-list" aria-label="Countries and markets">{visibleCountries.length ? visibleCountries.map((country) => <button className="country-choice" type="button" key={country.code} aria-pressed={selectedCountry?.code === country.code} onClick={() => setSelectedName(country.name)}><span className="country-flag" aria-hidden="true">{country.flag}</span><span>{country.name}</span><span className="country-code">{country.code}</span></button>) : <p className="country-empty">No countries in this region match that search.</p>}</div>
      </section>
    </div>

    <section className="selected-market-card" aria-live="polite" aria-atomic="true">
      {selectedCountry ? <>
        <div className="selected-market-heading"><span className="country-flag" aria-hidden="true">{selectedCountry.flag}</span><div><span className="article-index">ILLUSTRATIVE DESTINATION · {selectedCountry.region.toUpperCase()}</span><h3>{selectedCountry.name}</h3><span className="selected-market-location">{selectedCountry.market} · {formatCoordinate(selectedCountry.latitude, "N", "S")} · {formatCoordinate(selectedCountry.longitude, "E", "W")}</span></div><span className="country-code">{selectedCountry.code}</span></div>
        <p>{selectedCountry.description}</p>
        <div className="route-direction"><span>INDIA · ORIGIN</span>{selectedCountry.name !== INDIA_ORIGIN.name && <><span className="route-direction-line" aria-hidden="true" /><span>{selectedCountry.name.toUpperCase()}</span></>}</div>
        <p className="market-opportunity-note">Possible conversation topics include buyer connections, product sourcing, distribution and business collaboration. These are exploration themes, not confirmed market data or guaranteed opportunities.</p>
      </> : <p className="country-empty">Choose a region with available destinations to explore its illustrative connections.</p>}
    </section>

    <div className="community-trust-note"><span className="article-index">NETWORK INFORMATION</span><p>DoExim does not publish verified network-wide country totals or member statistics here. The countries shown are editable illustrative markets; they do not confirm local DoExim activity or event participation.</p><a href="/contact">Ask about a market <ArrowUpRight size={14} aria-hidden="true" /></a></div>
    <div className="community-origin-data" aria-hidden="true">ORIGIN COORDINATES · {INDIA_ORIGIN.latitude.toFixed(4)}° N · {INDIA_ORIGIN.longitude.toFixed(4)}° E</div>
  </div>
}
