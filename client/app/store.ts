import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/model/authSlice';
import productSearchReducer from '@/features/product-search/model/productSearchSlice';
import cartPageItemReducer from'@/widgets/cart-page/model/cartPageSlice'
import { viewedReducer } from '@/features/track-view/model/viewed-slice';
export const store = configureStore({
    reducer: {
        auth: authReducer,
        productSearch:productSearchReducer,
        cartPageItem:cartPageItemReducer,
        viewed:viewedReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;