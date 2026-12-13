import { Link } from 'react-router'
import { useState } from 'react'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import ProductGrid, { ProductPhoto } from '../components/ProductGrid.jsx'
import { products, rupees } from '../products.js'

export default function Shop({ addToBag }) {
  const [category, setCategory] = useState('All')
  const items = category === 'All' ? products : products.filter((product) => product.category === category)

  return (
    <section className="shop-page inner-page">
      <p className="eyebrow" data-enter><span className="status-dot" /> THE COLLECTION</p>
      <h1 data-enter>Shop essentials.</h1>
      <p className="intro" data-enter>Pick a fresh start for your counters, dishes, floors and glass.</p>
      <div className="filter-row" aria-label="Product categories">
        {['All', 'Everyday', 'Kitchen', 'Floors'].map((name) => (
          <button key={name} className="filter-button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      <ProductGrid items={items} addToBag={addToBag} />
    </section>
  )
}

export function ProductDetails({ product, addToBag }) {
  return (
    <section className="page-width inner-page">
      <Link className="text-link mb-7 inline-flex" to="/shop"><ArrowLeft size={18} /> Back to shop</Link>
      <div className="detail-grid">
        <ProductPhoto product={product} />
        <div className="detail-copy">
          <p className="eyebrow" data-enter><span className="status-dot" /> {product.category}</p>
          <h1 data-enter>{product.name}</h1>
          <p className="intro" data-enter>{product.description}</p>
          <p className="mt-4">{product.scent} · {product.size}</p>
          <p className="mt-3 text-2xl font-bold">{rupees(product.price)}</p>
          <button className="button mt-6" onClick={() => addToBag(product.id)}>Add to bag <ShoppingBag size={18} /></button>
        </div>
      </div>
    </section>
  )
}
