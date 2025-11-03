import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

 export const fetchAllProducts = createAsyncThunk("products/fetchAllProducts", async()=>{  //refer this link for createasyncthunk  https://redux-toolkit.js.org/api/createAsyncThunk
    const result = await axios.get("https://dummyjson.com/products")
    // console.log(result.data.products);

    sessionStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
    
})

const ProductSlice = createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        dummyAllProducts:[],
        loading:false,
        error:"",

    },

    reducers:{
        // synchronous action /function

        searchProduct:(state,action) =>{
         state.allProducts = state.dummyAllProducts?.filter(product => product?.title.toLowerCase().includes(action.payload?.toLowerCase()))
        }
    },

     extraReducers: (builder) => {

      // Asynchronous action handling


    // Add reducers for additional action types here, and handle loading state as needed

    //pending 
    builder.addCase(fetchAllProducts.pending, (state, action) => {
      // Add user to the state array
   state.loading = true
   state.allProducts =[]
   state.dummyAllProducts = []
   state.error= ""
    })

    // fulfilled

    builder.addCase(fetchAllProducts.fulfilled, (state, action) => {
      
   state.loading = false
   state.allProducts =action.payload
   state.dummyAllProducts =action.payload
   state.error= ""
    })

    //rejected

    builder.addCase(fetchAllProducts.rejected, (state, action) => {
     
   state.loading = false
   state.allProducts = []
   state.dummyAllProducts = []
   state.error= "API CALL FAILED"
    })


  },



})

export const {  searchProduct} = ProductSlice.actions

export default ProductSlice.reducer