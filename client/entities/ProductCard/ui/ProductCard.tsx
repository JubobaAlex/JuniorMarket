'use client'
import Link from "next/link"
import '../style/ProductCard.css'
import AddToCartButton from "@/features/add-to-cart/ui/AddToCartButton"
import { Product } from "@/widgets/cart-page/types/cartInterface"
interface ProductCardProps {
    product:Product,
    hideButton:boolean
}
export default function ProductCard({product , hideButton}:ProductCardProps) {
    return (
        <div className="product-card-container">
            <Link href={`${product.id}/product`}>
            <img src={product.imageUrl} />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <span>{product.price} ₽</span>
            </Link>
            {!hideButton && <AddToCartButton product={product}/>}
        </div>
    )
}