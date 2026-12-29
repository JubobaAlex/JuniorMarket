'use client'

import ProductCard from "@/entities/ProductCard/ui/ProductCard"
import handleGetViewed from "@/features/track-view/model/handleGetViewed"
import { ViewedProduct } from "@/features/track-view/types/ViewedProduct"
import { useEffect, useState } from "react"
import '../style/HistoryPageFeed.css'

export default function HistoryPageFeed() {
    const [products, setProducts] = useState<ViewedProduct[]>([])
    const [error, setError] = useState<null | Error>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    useEffect(() => {
        async function getHistory() {
            try {
                setIsLoading(true)
                const result = await handleGetViewed()
                setProducts(result)
            }
            catch (err) {
                if(err instanceof Error) {
                    setError(err)
                }
            }
            finally {
                setIsLoading(false)
            }
        }

        getHistory()
    }, [])

    if (process.env.NODE_ENV === 'development') console.log(products)

    return (
        <div className="history-feed">
            <span className="history-feed-title">Ваша история просмотров товаров</span>

            {!isLoading && !error && products.length === 0 && (
                <div className="history-feed-empty">
                    Вы ещё не просматривали товары
                </div>
            )}

            {!isLoading && !error && products.length > 0 && (
                <div className="history-feed-grid">
                    {products.map((product) => (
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