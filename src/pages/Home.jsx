import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../Redux/ProductSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons'

function Home() {

    const dispatch = useDispatch()

   const {allProducts,error,loading} =  useSelector((state)=>state. productReducer)
//    console.log(allProducts,error,loading);

//pagenation

const productsPerPage = 8
const totalPages = Math.ceil(allProducts.length/productsPerPage)
const [currentPage, setCurrentPage] = useState(1)
const currentPageProductLastIndex = currentPage * productsPerPage //1*8 = 8
const currentPageProductFirstIndex = currentPageProductLastIndex - productsPerPage //8 - 8 = 0

const visibleProducts = allProducts?.slice(currentPageProductFirstIndex,currentPageProductLastIndex)

const navigatePrevPage = () =>{
    if(currentPage != 1){
        setCurrentPage(currentPage - 1)
    }
}

const navigateNextPage = () =>{
    if(currentPage != totalPages){
        setCurrentPage(currentPage + 1)
    }
}
   

    useEffect(()=>{
        dispatch(fetchAllProducts())
    },[])


  return (
    <>
    <Header insideHome={true}/>
    <div className='pt-36 mx-5'>

        {
            loading ?
            <p>Loading</p>
            :

             <div className='grid grid-cols-4 gap-4'>
                { allProducts?.length > 0 ?
                 visibleProducts?.map ((product)=>(

                    <div key={product?.id} className='rounded p-2 shadow'>
                {/* image */}

                <img height={"200px"} className='' src={product?.thumbnail} alt="" />
    
               <div className='text-center'>
                    {/* titile */}
                    <h3 className=''>{product?.title}</h3>
        
                    {/* link */}
                    <Link to={`/${product?.id}/view`} className='bg-violet-900 p-1 rounded text-white mt-3 inline-block'>View More....</Link>
               </div>
    
            </div>

                ))
:
"product not found"
            
        }

        </div>

        }

          {/* pagination */}
          <div className=' text-center mt-20 font-bold text-2xl'>
            <button onClick={navigatePrevPage} className='cursor-pointer'><FontAwesomeIcon icon={faBackward} /></button>
            <span className='ms-3 me-3'>{currentPage} of {totalPages}</span>
            <button onClick={navigateNextPage} className='cursor-pointer'><FontAwesomeIcon icon={faForward} /></button>
        </div>
       
    </div>
  


    </>
  )
}

export default Home