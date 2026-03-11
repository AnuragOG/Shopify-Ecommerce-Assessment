import { useState, useEffect, useMemo, useRef } from 'react'

const SORT_OPTIONS = {
  DEFAULT: 'default',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
}

const MOCK_PRODUCTS = [
  { id: 1, title: "Fjallraven - Foldsack No. 1 Backpack", price: 109.95, category: "men's clothing", image: "https://fakestoreapi.com/img/81fAn1do4yL._AC_UY879_.jpg", rating: { rate: 3.9, count: 120 } },
  { id: 2, title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3, category: "men's clothing", image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg", rating: { rate: 4.1, count: 259 } },
  { id: 3, title: "Mens Cotton Jacket", price: 55.99, category: "men's clothing", image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg", rating: { rate: 4.7, count: 500 } },
  { id: 4, title: "Mens Casual Slim Fit", price: 15.99, category: "men's clothing", image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg", rating: { rate: 2.1, count: 430 } },
  { id: 5, title: "John Hardy Women's Legends Naga Gold & Silver Dragon Bracelet", price: 695, category: "jewelery", image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_FMwebp_QL65_.jpg", rating: { rate: 4.6, count: 400 } },
  { id: 6, title: "Solid Gold Petite Micropave", price: 168, category: "jewelery", image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_FMwebp_QL65_.jpg", rating: { rate: 3.9, count: 70 } },
  { id: 7, title: "White Gold Plated Princess", price: 9.99, category: "jewelery", image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_FMwebp_QL65_.jpg", rating: { rate: 3, count: 400 } },
  { id: 8, title: "Pierced Owl Rose Gold Plated Stainless Steel Double", price: 10.99, category: "jewelery", image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_FMwebp_QL65_.jpg", rating: { rate: 1.9, count: 100 } },
  { id: 9, title: "WD 2TB Elements Portable External Hard Drive", price: 64, category: "electronics", image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg", rating: { rate: 3.3, count: 203 } },
  { id: 10, title: "SanDisk SSD PLUS 1TB Internal SSD", price: 109, category: "electronics", image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg", rating: { rate: 2.9, count: 470 } },
  { id: 11, title: "Silicon Power 256GB SSD", price: 109, category: "electronics", image: "https://fakestoreapi.com/img/71kEqp3aZaL._AC_SX679_.jpg", rating: { rate: 4.8, count: 319 } },
  { id: 12, title: "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive", price: 114, category: "electronics", image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg", rating: { rate: 4.8, count: 400 } },
  { id: 13, title: "Acer SB220Q bi 21.5 inches Full HD IPS Ultra-Thin Monitor", price: 599, category: "electronics", image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg", rating: { rate: 2.9, count: 250 } },
  { id: 14, title: "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor", price: 999.99, category: "electronics", image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg", rating: { rate: 2.2, count: 140 } },
  { id: 15, title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket", price: 56.99, category: "women's clothing", image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg", rating: { rate: 2.6, count: 235 } },
  { id: 16, title: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket", price: 29.95, category: "women's clothing", image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg", rating: { rate: 2.9, count: 340 } },
  { id: 17, title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats", price: 39.99, category: "women's clothing", image: "https://fakestoreapi.com/img/71HblAHs1xL._AC_UY879_-2.jpg", rating: { rate: 3.8, count: 679 } },
  { id: 18, title: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85, category: "women's clothing", image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_.jpg", rating: { rate: 4.7, count: 130 } },
  { id: 19, title: "Opna Women's Short Sleeve Moisture Tunic", price: 7.95, category: "women's clothing", image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_.jpg", rating: { rate: 4.5, count: 146 } },
  { id: 20, title: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99, category: "women's clothing", image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg", rating: { rate: 3.6, count: 145 } },
]

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [usingMock, setUsingMock] = useState(false)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState(SORT_OPTIONS.DEFAULT)

  // useRef to track if component is still mounted — survives StrictMode double-invoke
  const isMounted = useRef(true)

  const loadProducts = async (signal) => {
    try {
      setLoading(true)
      setError(null)
      setUsingMock(false)

      const res = await fetch('https://fakestoreapi.com/products', { signal })

      // If aborted, just bail — don't touch state
      if (signal.aborted) return

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const data = await res.json()

      if (!signal.aborted && isMounted.current) {
        setProducts(data)
      }
    } catch (err) {
      // Ignore abort errors — they're intentional cleanup, not real errors
      if (err.name === 'AbortError' || signal.aborted) return

      // Real network error — fall back to mock data
      console.warn('API failed, using mock data:', err.message)
      if (isMounted.current) {
        setProducts(MOCK_PRODUCTS)
        setUsingMock(true)
        setError(null)
      }
    } finally {
      // Only update loading if not aborted
      if (!signal.aborted && isMounted.current) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    isMounted.current = true
    const controller = new AbortController()

    loadProducts(controller.signal)

    return () => {
      // On cleanup (StrictMode remount or unmount), abort & mark unmounted
      isMounted.current = false
      controller.abort()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const retry = () => {
    const controller = new AbortController()
    isMounted.current = true
    loadProducts(controller.signal)
  }

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))].sort()
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.title.toLowerCase().includes(q))
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (sortOrder === SORT_OPTIONS.PRICE_ASC) {
      result.sort((a, b) => a.price - b.price)
    } else if (sortOrder === SORT_OPTIONS.PRICE_DESC) {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [products, searchQuery, selectedCategory, sortOrder])

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSortOrder(SORT_OPTIONS.DEFAULT)
  }

  const isFiltered =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    sortOrder !== SORT_OPTIONS.DEFAULT

  return {
    products: filteredProducts,
    loading,
    error,
    usingMock,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    setSortOrder,
    resetFilters,
    isFiltered,
    totalCount: products.length,
    retry,
  }
}

export { SORT_OPTIONS }