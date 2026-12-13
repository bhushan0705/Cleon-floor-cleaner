export const products = [
  {
    id: 'multi-surface-spray',
    name: 'Multi-Surface Spray',
    category: 'Everyday',
    scent: 'Mint & Eucalyptus',
    size: '500 ml',
    price: 299,
    description: 'A quick everyday spray for sealed counters, tables and other wipeable surfaces.',
  },
  {
    id: 'dish-wash',
    name: 'Dish Wash',
    category: 'Kitchen',
    scent: 'Lemon Zest',
    size: '500 ml',
    price: 249,
    description: 'A fresh lemon-scented wash for your plates, pans and everyday dishes.',
  },
  {
    id: 'floor-cleaner',
    name: 'Floor Cleaner',
    category: 'Floors',
    scent: 'Lavender',
    size: '500 ml',
    price: 349,
    description: 'A lavender-scented cleaner for the regular mop-and-reset routine.',
  },
  {
    id: 'glass-cleaner',
    name: 'Glass Cleaner',
    category: 'Everyday',
    scent: 'Pink Grapefruit',
    size: '500 ml',
    price: 279,
    description: 'A light spray for mirrors, windows and other compatible glass surfaces.',
  },
]

export function rupees(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
