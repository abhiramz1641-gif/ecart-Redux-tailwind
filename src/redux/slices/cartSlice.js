import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        addToCart: (state, actionFromComponent) => {
            const existingProduct = state.find(item => item.id == actionFromComponent.payload.id)
            if (existingProduct) {
                existingProduct.quantity++
                existingProduct.totalPrice = parseFloat((existingProduct.price * existingProduct.quantity).toFixed(2))
                console.log(existingProduct);
                const remainingProducts = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProducts, existingProduct]
            } else {
                state.push({ ...actionFromComponent.payload, quantity: 1, totalPrice: actionFromComponent.payload.price })
            }
        },
        quantityIncrement: (state, actionFromView) => {

            const existingProduct = state.find(item => item.id == actionFromView.payload)
            existingProduct.quantity++
            existingProduct.totalPrice = parseFloat((existingProduct.price * existingProduct.quantity).toFixed(2))
            const remainingProducts = state.filter(item => item.id != actionFromView.payload)
            state = [...remainingProducts, existingProduct]

        },
        quantityDecrement: (state, actionFromView) => {

            const existingProduct = state.find(item => item.id == actionFromView.payload)
            existingProduct.quantity--
            existingProduct.totalPrice = parseFloat((existingProduct.price * existingProduct.quantity).toFixed(2))
            const remainingProducts = state.filter(item => item.id != actionFromView.payload)
            state = [...remainingProducts, existingProduct]

        },
        deleteCart:(state)=>{
            const r=[]
            return state=[...r]
        },
        deleteProduct:(state,actionFromCart)=>{

            const remainingProducts=state.filter(item=>item.id!=actionFromCart.payload)
            return state=[...remainingProducts]

        }
    }
})

export const { addToCart ,quantityIncrement ,quantityDecrement ,deleteCart,deleteProduct } = cartSlice.actions
export default cartSlice.reducer


