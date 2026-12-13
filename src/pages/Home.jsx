import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Asterisk, Droplets, ShoppingBag, Sparkles } from 'lucide-react'
import ProductGrid from '../components/ProductGrid.jsx'
import { products } from '../products.js'

export default function Home({ addToBag }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow" data-enter><span className="status-dot" /> THE EVERYDAY CLEAN CLUB</p>
          <h1 data-enter>Good clean<br /><em>feeling.</em></h1>
          <p className="hero-description" data-enter>Fresh scents. Hardworking formulas. Meet the home care essentials you’ll actually look forward to using.</p>
          <div data-enter><Link className="button" to="/shop">Shop essentials <ArrowRight size={19} /></Link></div>
        </div>
        <div className="hero-image">
          <img src="/mint-theory-hero.jpg" alt="Mint Theory cleaning bottles on a lavender studio set with lemon and eucalyptus" fetchPriority="high" />
          <div className="hero-stamp" aria-hidden="true"><Sparkles size={25} /><span>THE FRESH<br />SIDE OF CLEAN</span></div>
        </div>
      </section>
      <div className="benefits" aria-label="Collection highlights">
        <span><Droplets /> Everyday essentials</span>
        <span><Asterisk /> Fresh signature scents</span>
        <span><ShoppingBag /> From ₹249</span>
      </div>
      <section className="page-width collection" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="status-dot" /> THE COLLECTION</p><h2>Meet your clean crew.</h2></div>
          <Link className="text-link" to="/shop">Shop all <ArrowUpRight size={18} /></Link>
        </div>
        <ProductGrid items={products} addToBag={addToBag} />
      </section>
      <section className="story-strip page-width">
        <Sparkles size={40} strokeWidth={1.4} />
        <div><h2>Make room for fresh.</h2><p>A little reset for the rooms you use every day.</p></div>
        <Link className="button" to="/about">Our story <ArrowRight size={18} /></Link>
      </section>
    </>
  )
}
