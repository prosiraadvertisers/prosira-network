import { ArrowDown, ArrowRight } from "lucide-react"
import { days } from "@/data/agenda"
import { exportJourneyStages } from "@/data/export-journey"

export function EventJourney() {
  return <section className="journey-section section-pad" id="journey">
    <div className="section-kicker"><span>03 / THREE DAYS. ONE BIGGER PICTURE.</span><span>MUMBAI · APRIL 2027</span></div>
    <div className="journey-heading" id="visitors"><div><p className="eyebrow"><span className="eyebrow-line" /> FROM FIRST STEP TO FARTHER REACH</p><h2>YOUR NEXT MOVE,<br /><span>MADE CLEAR.</span></h2></div><p className="body-muted">A focused three-day journey from first export idea to global-scale ambition.</p></div>
    <ol className="export-sequence" aria-label="A product's export journey">{exportJourneyStages.map((stage, index) => <li className="export-sequence-step" key={stage}><span>{String(index + 1).padStart(2, "0")}</span>{stage}</li>)}</ol>
    <div className="journey-grid">{days.map((item, index) => <article className="journey-day" key={item.day} style={{ "--day-accent": item.color } as React.CSSProperties}>
      <div className="journey-day-top"><span>{item.day}</span><span className="journey-day-mark">0{index + 1}</span></div><h3>{item.title}</h3><p className="journey-prompt">“{item.prompt}”</p><div className="journey-path">{item.steps.map((step, stepIndex) => <div className="journey-step" key={step}><span className="journey-node">{String(stepIndex + 1).padStart(2, "0")}</span><span>{step}</span>{stepIndex < item.steps.length - 1 && <span className="journey-connector" />}</div>)}</div><a className="journey-explore" href="#contact">Discover the journey <ArrowRight size={15} /></a>
    </article>)}</div>
    <div className="journey-note"><ArrowDown size={14} /><span>YOUR TRADE STORY STARTS HERE</span><span className="journey-note-rule" /><span>21 — 23 APRIL 2027</span></div>
  </section>
}
