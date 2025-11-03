import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../Redux/CartSlice'
import { removeWishListItem } from '../Redux/WishlistSlice'
import { Link } from 'react-router-dom'

function Wishlist() {

  const userWishlist = useSelector(state => state.wishlistReducer)
  const dispatch = useDispatch()
   const userCart=useSelector(state=>state.cartReducer)

  const handleAddToCart = (product) =>{
    dispatch(addToCart(product))
    dispatch(removeWishListItem(product?.id))
    const existingProduct = userCart?.find(item=> item?.id == product?.id)
    if(existingProduct){
      alert("product updated successfully")
    }
  }

  return (

    <>
    <Header/>
    <div className='pt-36 mx-5'>
        <h1 className='text-center text-red-600 text-4xl  '>My WishList</h1>

        {userWishlist?.length > 0 ? 
        <div className='grid grid-cols-4 gap-4'>

          {userWishlist?.map((product)=>(
            <div className='rounded p-2 shadow'>
                {/* image */}
                <img height={"200px"} className='' src={product?.thumbnail} alt="" />
    
               <div className='text-center'>
                    {/* titile */}
                    <h3 className=''>{product?.title}</h3>
        
                    {/* action-buttons */}
                    <div className='flex justify-evenly text-2xl my-2'>
                        <button  onClick={()=>dispatch(removeWishListItem(product?.id))} ><FontAwesomeIcon icon={faHeartCircleXmark} className='text-red-500' /></button>
                        <button onClick={()=>handleAddToCart(product)} ><FontAwesomeIcon icon={faCartShopping} className='text-green-500' /></button>
                    </div>

               </div>
    
            </div>

          ))}
         
          
        </div>
         :
          // <p>wishlist is empty</p>

          <div className='flex justify-center items-center  flex-col my-10'> 
            <img className='' src='https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/ff3d4184709259.5d65a44a72800.gif'/>
            <p className='font-bold my-10 text-xl'>your Wishlist is empty!!</p>
            <Link to={'/'} className='text-blue-500 underline'>Back to Home</Link>
       </div>
        }
    </div>

    </>
  )
}

export default Wishlist