'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import type { MouseEvent } from 'react'
import { CartItem } from '@/widgets/cart-page/types/cartInterface'
import ProductCard from '@/entities/ProductCard/ui/ProductCard'
import '../style/ProductHistorySlider.css'

interface ProductHistorySliderProps {
  products: CartItem[]
  scrollStep?: 'item' | 'page'
  className?: string
}

export default function ProductHistorySlider({
  products,
  scrollStep = 'item',
  className,
}: ProductHistorySliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const { scrollLeft, scrollWidth, clientWidth } = track
    setCanScrollLeft(scrollLeft > 1)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1)
  }, [])

  useEffect(() => {
    updateArrows()
    const track = trackRef.current
    if (!track) return

    const ro = new ResizeObserver(updateArrows)
    ro.observe(track)
    window.addEventListener('resize', updateArrows)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', updateArrows)
    }
  }, [updateArrows, products.length])

  const scrollByStep = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    let delta = track.clientWidth
    if (scrollStep === 'item') {
      const firstSlide = track.firstElementChild as HTMLElement | null
      const gap = parseFloat(getComputedStyle(track).gap) || 16
      delta = (firstSlide?.offsetWidth ?? track.clientWidth) + gap
    }
    track.scrollBy({ left: dir * delta, behavior: 'smooth' })
  }

  const isDown = useRef(false)
  const startX = useRef(0)
  const startScroll = useRef(0)

  const onMouseDown = (e: MouseEvent) => {
    const track = trackRef.current
    if (!track) return
    isDown.current = true
    startX.current = e.pageX
    startScroll.current = track.scrollLeft
    track.style.cursor = 'grabbing'
  }
  const onMouseMove = (e: MouseEvent) => {
    if (!isDown.current) return
    const track = trackRef.current
    if (!track) return
    e.preventDefault()
    track.scrollLeft = startScroll.current - (e.pageX - startX.current) * 1.5
  }
  const onMouseUp = () => {
    isDown.current = false
    const track = trackRef.current
    if (track) track.style.cursor = 'grab'
  }

  if (!products.length) {
    return <div className="product-history-slider_empty">Вы ещё ничего не смотрели</div>
  }

  return (
    <div className={`product-history-slider ${className ?? ''}`}>
      <button
        type="button"
        className="product-history-slider_arrow product-history-slider_arrow_left"
        onClick={() => scrollByStep(-1)}
        disabled={!canScrollLeft}
        aria-label="Назад"
      >
        ‹
      </button>

      <div
        ref={trackRef}
        className="product-history-slider_track"
        onScroll={updateArrows}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        {products.map((prod) => (
          <div key={prod.id} className="product-history-slider_slide">
            <ProductCard product={prod.product} hideButton={true} />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="product-history-slider_arrow product-history-slider_arrow_right"
        onClick={() => scrollByStep(1)}
        disabled={!canScrollRight}
        aria-label="Вперёд"
      >
        ›
      </button>
    </div>
  )
}