import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishList } from '../Redux/WishlistSlice'
import { addToCart } from '../Redux/CartSlice'

function View() {

    const [product, setProduct] = useState({})

    const dispatch = useDispatch()

    const userWishlist = useSelector(state => state.wishlistReducer)



    const {id}= useParams()
    // console.log(id);

    console.log(product);

    const handleAddToWishlist = () =>{
      const existingProduct = userWishlist?.find(item => item.id == product.id)
      if(existingProduct){
        alert("product already in your wishlist ..add others")
      }
      else{
        dispatch(addToWishList(product))
      }
    }
    

    useEffect(()=>{
        const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))

        setProduct(allProducts.find(item=> item.id == id))

        
    })
    
  return (
    <>
    <Header/>
      <div className="p-8 md:p-16 bg-white text-black">
      <div className="grid md:grid-cols-2 gap-10 items-start pt-38">
       
        <div className="flex flex-col items-center">
          <img height={"300px"}
            src={product?.thumbnail}
            alt="Essence Mascara Lash Princess"
            className="w-64 md:w-80 object-contain"
          />

         
          <div className="flex flex-wrap gap-4 mt-6">
            <button onClick={handleAddToWishlist} className="bg-blue-600 text-white px-4 py-2 text-sm font-semibold rounded hover:bg-blue-700 transition">
              ADD TO WISHLIST
            </button>
            <button onClick={()=> dispatch(addToCart(product))} className="bg-green-600 text-white px-4 py-2 text-sm font-semibold rounded hover:bg-green-700 transition">
              ADD TO CART
            </button>
          </div>
        </div>

      
        <div >
          <h2 className="text-3xl font-extrabold mb-2">      

{product.title}
          </h2>
          <p className="text-red-600 font-bold text-xl mb-3">₹{product?.price}</p>

          <p className="text-sm mb-1">
            <span className="font-semibold">Brand :</span>{product?.brand}
          </p>
          <p className="text-sm mb-1">
            <span className="font-semibold">Category :</span>{product?.category}
          </p>
          <p className="text-sm mb-4">
            <span className="font-semibold">Description :</span> 
            {product?.description}
          </p>

        

          
          <div className="mt-8">
            <h3 className="text-lg font-bold mb-3">Client Reviews</h3>

            {
                product?.reviews?.length > 0 &&
                product ?.reviews ?.map ((item)=>(

                    <div className="border border-gray-300 rounded p-3 mb-3 shadow-sm">
              <p className="font-semibold">
               {item ?.reviewerName}
                <span className="font-normal">{item?.comment}</span>
              </p>
              <p className="flex items-center text-sm mt-1">
                Rating :{item?.rating} <FontAwesomeIcon icon={faStar}  className="text-yellow-500"/> 
              </p>
            </div>


                ))
            }

           
            

           
           
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default View