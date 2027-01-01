'use client'
import '../style/HistoryWidgets.css'
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import Link from 'next/link';
export default function HistoryWidgets() {
    const viewed  = useSelector((state: RootState) => state.viewed)
    const preview = viewed.historyProduct.slice(0, 3)
    return (
        <div className='container-HistoryWidgets'>
            {viewed.historyProduct.length === 0 ? (
                <div className='history-empty'>Вы ещё не просматривали товары</div>
            ): (
            
            <div className='container-content-history-product'>     
                {preview.map((product) => (
                    <div className='container-product-image-history' key={product.productId}>
                        <img
                            src={product.product.imageUrl}
                            alt={product.product.title}
                        />
                    </div>
                ))}

                <Link href={'/history'}>Посмотреть все</Link>
            </div>
            )}
        </div>
    )
}