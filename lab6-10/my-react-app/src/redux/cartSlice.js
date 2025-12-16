import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCart, addToCartApi, removeFromCartApi } from '../api/api';

const initialState = {
    items: [],
    status: 'idle', 
    error: null
};

export const fetchCartItems = createAsyncThunk('cart/fetchCartItems', async () => {
    const response = await fetchCart();
    return response;
});

export const addToCart = createAsyncThunk('cart/addToCart', async (item) => {

    const response = await addToCartApi(item);
    return response;
});

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (id) => {
    const response = await removeFromCartApi(id);
    return response;
});

export const updateQuantity = createAsyncThunk('cart/updateQuantity', async ({ cartId, quantity }) => {
    const response = await addToCartApi({ cartId, quantity });
    return response;
});


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCartItems.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchCartItems.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.items = action.payload;
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.items = action.payload;
            })
            .addCase(updateQuantity.fulfilled, (state, action) => {
                state.items = action.payload;
            });
    },
});

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
export const selectCartTotalQuantity = (state) => state.cart.items.reduce((total, item) => total + item.quantity, 0);

export default cartSlice.reducer;
