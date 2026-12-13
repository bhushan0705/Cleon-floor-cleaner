import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Menu, ShoppingBag, Sparkles, X } from 'lucide-react'
import gsap from 'gsap'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import Bag from './components/Bag.jsx'
import Home from './pages/Home.jsx'
import Shop, { ProductDetails } from './pages/Shop.jsx'
import InfoPage from './pages/InfoPage.jsx'
import { products } from './products.js'

const links = [
  ['Home', '/'],
  ['Shop', '/shop'],
  ['About', '/about'],
  ['FAQs', '/faq'],
]

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="CLEON home">
      <span className="brand-mark" aria-hidden="true"><Sparkles size={17} /></span>
      CLEON
    </Link>
  )
}

function animateNavLink(event, hovering) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const link = event.currentTarget
  const underline = link.querySelector('.nav-underline')

  gsap.to(underline, {
    scaleX: hovering || link.classList.contains('active') ? 1 : 0,
    duration: 0.25,
    ease: 'power2.out',
    overwrite: true,
    onComplete: () => {
      if (!hovering) gsap.set(underline, { clearProps: 'transform' })
    },
  })
}

function NotFound() {
  return (
    <section className="page-width inner-page">
      <h1>Page not found.</h1>
      <Link className="text-link mt-6" to="/">Go home <ArrowRight size={18} /></Link>
    </section>
  )
}

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem('mint-theory-bag')) || {}
    return Object.fromEntries(products.map(({ id }) => [
      id, Number.isSafeInteger(saved[id]) && saved[id] > 0 ? saved[id] : 0,
    ]))
  } catch {
    return {}
  }
}

export default function App() {
  const main = useRef(null)
  const dialog = useRef(null)
  const [bag, setBag] = useState(readBag)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const product = products.find(({ id }) => path === '/shop/' + id)
  const count = Object.values(bag).reduce((sum, quantity) => sum + quantity, 0)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    document.title = product ? product.name + ' | CLEON' : ({
      '/': 'CLEON | Everyday Home Cleaning',
      '/shop': 'Shop Home Cleaning | CLEON',
      '/about': 'About | CLEON',
      '/faq': 'FAQs | CLEON',
    }[path] || 'Page Not Found | CLEON')

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(main.current.querySelectorAll('[data-enter]'), {
        opacity: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.075,
        ease: 'power2.out',
      })
    })
    return () => motion.revert()
  }, [path, product])

  function changeQuantity(id, amount) {
    const nextBag = { ...bag, [id]: Math.max(0, (bag[id] || 0) + amount) }
    setBag(nextBag)
    try {
      localStorage.setItem('mint-theory-bag', JSON.stringify(nextBag))
    } catch {
      // The bag still works for this page if browser storage is unavailable.
    }
  }

  function addToBag(id) {
    changeQuantity(id, 1)
    dialog.current.showModal()
  }

  return (
    <>
      <button className="skip-link" onClick={() => main.current.focus()}>Skip to content</button>
      <div className="announcement"><Sparkles size={13} /> A fresh take on everyday cleaning</div>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav id="site-nav" className={menuOpen ? 'site-nav nav-open' : 'site-nav'} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <NavLink
                key={href}
                to={href}
                onClick={() => setMenuOpen(false)}
                onPointerEnter={(event) => animateNavLink(event, true)}
                onPointerLeave={(event) => animateNavLink(event, false)}
              >
                <span className="nav-label">
                  {label}
                  <span className="nav-underline" aria-hidden="true" />
                </span>
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="bag-toggle" aria-label={'Open bag, ' + count + ' items'} onClick={() => dialog.current.showModal()}>
              <ShoppingBag size={19} /><span>{count}</span>
            </button>
            <button className="icon-button menu-toggle" aria-controls="site-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home addToBag={addToBag} />} />
          <Route path="/shop" element={<Shop addToBag={addToBag} />} />
          <Route path="/shop/:productId" element={product ? <ProductDetails product={product} addToBag={addToBag} /> : <NotFound />} />
          <Route path="/about" element={<InfoPage />} />
          <Route path="/faq" element={<InfoPage isFaq />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div><Brand /><p className="mt-2 text-sm">Fresh essentials for everyday cleaning.</p></div>
          <nav className="flex flex-wrap gap-5 text-sm" aria-label="Footer navigation">
            {links.slice(1).map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}
          </nav>
          <address className="footer-address">
            <p>Manufactured by <strong>Trishul Infinity</strong></p>
            <p>Sambhapur, Taluka Hatkanangle</p>
            <p>District Kolhapur, Maharashtra 416122</p>
            <Link to="mailto:trishulinfinity01@gmail.com">trishulinfinity01@gmail.com</Link>
          </address>
        </div>
      </footer>
      <Bag dialog={dialog} bag={bag} changeQuantity={changeQuantity} />
    </>
  )
}
