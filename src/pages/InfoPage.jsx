import { Link } from 'react-router'
import { ArrowDown, ArrowRight } from 'lucide-react'

const questions = [
  ['Can I order from this site?', 'This is a demo storefront. You can browse products and try the shopping bag.'],
  ['What size are the bottles?', 'Each product in the demo range comes in a 500 ml bottle.'],
  ['How do I choose a cleaner?', 'Start with the surface you want to clean. Use the category filters on the shop page to find the right product.'],
  ['Will my bag stay when I leave the page?', 'Yes. Your browser saves your bag on this device until you remove the items or clear your browser storage.'],
]

export default function InfoPage({ isFaq }) {
  return (
    <section className="page-width inner-page">
      <p className="eyebrow" data-enter><span className="status-dot" /> {isFaq ? 'HELP' : 'ABOUT MINT THEORY'}</p>
      <h1 data-enter>{isFaq ? 'Frequently asked questions.' : 'A little more fresh.'}</h1>
      {isFaq ? (
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ArrowDown size={18} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      ) : (
        <div className="detail-grid mt-8">
          <img className="rounded-2xl" src="/mint-theory-hero.jpg" alt="The Mint Theory home care range" />
          <div className="detail-copy">
            <p className="intro">Mint Theory is a home care concept built around the everyday reset. A wiped counter, a clear mirror and a freshly mopped floor can change how a room feels.</p>
            <p className="intro mt-4">Our range brings purpose-built cleaners and fresh scents to four of the jobs you do most often.</p>
            <Link className="button mt-6" to="/shop">Explore the range <ArrowRight size={18} /></Link>
          </div>
        </div>
      )}
    </section>
  )
}
