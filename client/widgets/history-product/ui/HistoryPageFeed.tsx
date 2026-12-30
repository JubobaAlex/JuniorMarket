'use client'

import ProductCard from "@/entities/ProductCard/ui/ProductCard"
import '../style/HistoryPageFeed.css'
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/app/store"
import Loading from "@/shared/loading/ui/Loading"
import Modal from "@/shared/Modal/ui/Modal"
import { useRouter } from "next/navigation"
import { clearError, fetchProductHistory } from "@/features/track-view/model/viewed-slice"
import { useEffect } from "react"

export default function HistoryPageFeed() {
    const viewed  = useSelector((state: RootState) => state.viewed);
    const router = useRouter()
    const dispatch = useDispatch<AppDispatch>()

    useEffect(() => {
        return () => {
            dispatch(clearError())
        }
    },[dispatch])
    if (process.env.NODE_ENV === 'development') console.log(viewed.historyProduct)
    
    if(viewed.loading) return <Loading centered overlay/>
    if(viewed.error) return <Modal
                                title="Ошибка"
                                description={viewed.error.message}
                                cancelText="Назад на главную"
                                confirmText="Повторить попытку"
                                onClose={() => router.push('/')}
                                onConfirm={() => dispatch(fetchProductHistory() as any)}
                             />
    return (
        <div className="history-feed">
            <span className="history-feed-title">Ваша история просмотров товаров</span>

            {!viewed.loading && !viewed.error && viewed.historyProduct.length === 0 && (
                <div className="history-feed-empty">
                    Вы ещё не просматривали товары
                </div>
            )}

            {viewed.historyProduct.length > 0 && (
                <div className="history-feed-grid">
                    {viewed.historyProduct.map((product) => (
                        <ProductCard
                            key={product.productId}
                            product={product.product}
                            hideButton={true}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}