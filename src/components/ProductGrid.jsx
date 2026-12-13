import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { rupees } from '../products.js'

export function ProductPhoto({ product }) {
  return (
    <img
      className="product-photo"
      loading="lazy"
      alt={product.name}
      src={'/' + product.id + '.jpg'}
    />
  )
}

export default function ProductGrid({ items, addToBag }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-5 lg:grid-cols-4">
      {items.map((product) => (
        <article key={product.id} className="min-w-0">
          <Link className="product-link" to={'/shop/' + product.id} aria-label={'View ' + product.name}>
            <ProductPhoto product={product} />
          </Link>
          <div className="mt-3 flex items-start justify-between gap-2">
            <div>
              <Link className="product-name" to={'/shop/' + product.id}>{product.name}</Link>
              <p className="product-meta">{product.scent} · {product.size}</p>
            </div>
            <button className="icon-button add-button shrink-0" aria-label={'Add ' + product.name + ' to bag'} onClick={() => addToBag(product.id)}>
              <Plus size={19} />
            </button>
          </div>
          <p className="mt-2 font-bold">{rupees(product.price)}</p>
        </article>
      ))}
    </div>
  )
}
