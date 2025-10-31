import { createSlice } from "@reduxjs/toolkit"

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:[],
    reducers:{
        addToWishlist:(state,actionfromview)=>{
            state.push(actionfromview.payload)
        },
        removeWishlist:(state,actionfromWishlist)=>{
            return state.filter(item=>item.id!=actionfromWishlist.payload)
        }
    }
})


export const {addToWishlist,removeWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer