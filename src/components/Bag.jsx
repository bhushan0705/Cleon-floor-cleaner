import { Link } from 'react-router'
import { Minus, Plus, X } from 'lucide-react'
import { products, rupees } from '../products.js'

export default function Bag({ dialog, bag, changeQuantity }) {
  const items = products.filter((product) => bag[product.id] > 0)
  const total = items.reduce((sum, product) => sum + product.price * bag[product.id], 0)

  return (
    <dialog ref={dialog} className="bag-dialog" aria-labelledby="bag-title" onClick={(event) => {
      if (event.target === dialog.current) dialog.current.close()
    }}>
      <div className="bag-content">
        <div className="flex items-center justify-between">
          <h2 id="bag-title">Your bag</h2>
          <form method="dialog"><button className="icon-button" aria-label="Close bag"><X size={21} /></button></form>
        </div>
        {items.length === 0 ? (
          <p className="py-6">Your bag is empty. <Link className="underline" to="/shop" onClick={() => dialog.current.close()}>Shop essentials</Link></p>
        ) : (
          <>
            {items.map((product) => (
              <div key={product.id} className="bag-item">
                <div><p className="font-bold">{product.name}</p><p>{rupees(product.price * bag[product.id])}</p></div>
                <div className="flex items-center gap-2">
                  <button className="icon-button" aria-label={'Remove one ' + product.name} onClick={() => changeQuantity(product.id, -1)}><Minus size={16} /></button>
                  <span>{bag[product.id]}</span>
                  <button className="icon-button" aria-label={'Add one ' + product.name} onClick={() => changeQuantity(product.id, 1)}><Plus size={16} /></button>
                </div>
              </div>
            ))}
            <div className="mt-6 flex justify-between font-bold"><span>Subtotal</span><span>{rupees(total)}</span></div>
            <p className="mt-3 text-sm text-neutral-600">Demo storefront · Sample prices</p>
          </>
        )}
      </div>
    </dialog>
  )
}
