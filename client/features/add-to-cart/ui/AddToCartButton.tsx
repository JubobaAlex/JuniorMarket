import '../style/AddToCartButton.css'
import { useSelector } from 'react-redux';

import { RootState } from '@/app/store';
import hadleCreateProductCart from '@/entities/ProductCard/model/handleCreateProductCart';
import { Product } from '@/widgets/cart-page/types/cartInterface';

interface ProductCardProps {
    product:Product
}
export default function AddToCartButton({product}:ProductCardProps) {
   
    const user = useSelector(
        (state: RootState) => state.auth.user
    );

    function sendProductData(data:Product) {
        const dataObject = {
            "productId": data.id,
            "quantity": 1
        }
        hadleCreateProductCart(dataObject)
    }
    return (
        
        <div>
            {user?.role === 'BUYER' && (
                <button className='product-card-button' onClick={() => sendProductData(product)}>В корзину</button>
            )}
        </div>
    )
}