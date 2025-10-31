import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

//action returns promise
export const fetchProduct=createAsyncThunk("products/fetchProduct",async()=>{
    const result= await axios.get("https://dummyjson.com/products")
    // console.log(result.data.products);
    sessionStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
    
})


const productSlice=createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        dummyAllProducts:[],
        loading:"false",
        errmsg:""

    },
    reducers:{
        searchProduct:(state,actionFromHeader)=>{
            state.allProducts=state.dummyAllProducts.filter(item=>item.title.toLowerCase().includes(actionFromHeader.payload))
        }

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProduct.fulfilled,(state,apiResult)=>{
            state.allProducts=apiResult.payload
            state.dummyAllProducts=apiResult.payload
            state.loading=false
            state.errmsg=""
        })
        builder.addCase(fetchProduct.pending,(state)=>{
            state.allProducts=[]
            state.dummyAllProducts=[]
            state.loading=true
            state.errmsg=""
        })
        builder.addCase(fetchProduct.rejected,(state)=>{
            state.allProducts=[]
            state.dummyAllProducts=[]
            state.loading=false
            state.errmsg="API fetch failed"
        })
    }
})

export const {searchProduct}=productSlice.actions

export default productSlice.reducer