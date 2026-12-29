import { Product } from "@/widgets/cart-page/types/cartInterface";

export interface ViewedProduct {
    id: number
    product: Product
    productId: number
    userId: number
    viewedAt: string
}