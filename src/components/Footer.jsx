import { faFacebook, faGithub, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
     <footer className="bg-violet-900 text-white py-10 px-6 md:px-16 pt-3 mt-30">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
       
        <div>
          <h2 className="flex items-center text-lg font-bold mb-3">
             <Link to={"/"} className='text-2xl' > <FontAwesomeIcon icon={faTruckFast} className='text-2xl p-1' />Daily Cart</Link>
          </h2>
          <p className="text-sm leading-relaxed">
            Designed and built with all the love in the world by the Luminar
            team with the help of our contributors.
          </p>
          <p className="text-sm mt-2">
            Code licensed Luminar, docs CC BY 3.0.<br />
            Currently v5.3.2.
          </p>
        </div>

      
        <div>
          <h3 className="text-lg font-bold mb-3">Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Home Page</Link></li>
  <li><Link to="/wishlist">Wishlist Page</Link></li>
  <li><Link to="/cart">Cart Page</Link></li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-bold mb-3">Guides</h3>
          <ul className="space-y-2 text-sm">
            <li>React</li>
            <li>React Bootstrap</li>
            <li>React Router</li>
          </ul>
        </div>

   
        <div>
          <h3 className="text-lg font-bold mb-3">Contact Us</h3>
          <div className="flex items-center border-b border-gray-400 pb-2">
            <input
              type="email"
              placeholder="Enter your email here"
              className="bg-transparent outline-none text-sm w-full placeholder-gray-300"
            />
            <span className="ml-2 text-xl cursor-pointer">➜</span>
          </div>
          <div className="flex space-x-4 mt-4 text-xl">
            <FontAwesomeIcon icon={faTwitter} className="cursor-pointer hover:text-gray-300"/>
            <FontAwesomeIcon icon={faInstagram}  className="cursor-pointer hover:text-gray-300" />
           <FontAwesomeIcon icon={faFacebook} className="cursor-pointer hover:text-gray-300"  />
         <FontAwesomeIcon icon={faLinkedin} className="cursor-pointer hover:text-gray-300"  />
           <FontAwesomeIcon icon={faGithub} className="cursor-pointer hover:text-gray-300" />
          
          </div>
        </div>
      </div>

    
      <div className="text-center text-sm text-gray-200 mt-10 border-t border-gray-600 pt-4">
        Copyright © 2025  Daily Cart.All Rights Reserved.
      </div>
    </footer>


    </>
  )
}

export default Footer