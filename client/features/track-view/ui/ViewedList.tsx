'use client'

import { useEffect, useState, useCallback } from "react"
import handleGetViewed from "../model/handleGetViewed"
import { CartItem } from "@/widgets/cart-page/types/cartInterface"
import Loading from "@/shared/loading/ui/Loading"
import ProductHistorySlider from "@/widgets/product-history-slider/ui/ProductHistorySlider"
import Modal from "@/shared/Modal/ui/Modal"

export default function ViewedList() {
  const [error, setError] = useState<null | Error>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [product, setProduct] = useState<CartItem[]>([])
  const [modalOpen, setModalOpen] = useState<boolean>(false)

   const loadViewed = useCallback(() => {
    setModalOpen(true)
    setError(null)
    setIsLoading(true)
    handleGetViewed()
      .then((res) => setProduct(res))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    loadViewed()
  }, [loadViewed])

  if (error && modalOpen) return <Modal 
                      title="Ошибка,не получилось загрузить историю" 
                      description={`${error.message}`} 
                      onClose={() => {
                        setModalOpen(false)
                        loadViewed()
                      }} 
                      onConfirm={() => setModalOpen(false)} 
                      cancelText="Повторить попытку" 
                      confirmText="Закрыть"
                    />

  return (
    <div style={{ marginTop: '20px', width: '100%' }}>
      <b style={{ fontSize: '25px' }}>Ваша история</b>

      <div style={{ position: 'relative', width: '100%', minHeight: 280 }}>
        {isLoading ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 30, height: 30, display: 'flex' }}>
              <Loading size={30} />
            </div>
          </div>
        ) : (
          <ProductHistorySlider products={product} scrollStep="item" />
        )}
      </div>
    </div>
  )
}