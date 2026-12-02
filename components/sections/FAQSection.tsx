import { event } from "@/data/site-content"
import { zones } from "@/data/zones"

const questions = [
  { question: "What is DoExim Network?", answer: "DoExim Network is a global B2B trade ecosystem connecting Indian exporters, international buyers, manufacturers and trade service providers through an in-person exhibition and business networking event." },
  { question: "When and where is the DoExim event?", answer: `The event is scheduled for ${event.dateLabel} at ${event.venue} in ${event.city}, ${event.countryName}.` },
  { question: "Who should attend DoExim?", answer: "Exporters, manufacturers, international buyers, service providers and business leaders interested in global trade and cross-border collaboration can explore attending." },
  { question: "What business zones can visitors explore?", answer: `The ${zones.length} zones cover ${zones.map(({ title }) => title).join(", ")}.` },
]

export function FAQSection() {
  const structuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }
  return <section className="faq-section section-pad" aria-labelledby="faq-title"><div className="section-kicker"><span>06 / GOOD TO KNOW</span><span>THE ESSENTIALS</span></div><div className="faq-layout"><div><p className="eyebrow"><span className="eyebrow-line" /> CLEAR ANSWERS, BIGGER POSSIBILITIES</p><h2 id="faq-title">A FEW THINGS<br /><span>YOU MAY BE WONDERING.</span></h2></div><div className="faq-list">{questions.map(({ question, answer }, index) => <details className="faq-item" key={question}><summary><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /></section>
}
