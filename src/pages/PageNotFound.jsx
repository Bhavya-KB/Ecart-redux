import React from 'react'
import Header from '../components/Header'

function PageNotFound() {
  return (
    <>
    <Header/>
     <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50">
        <img
          className="w-[400px] max-w-full object-contain"
          src="https://static.vecteezy.com/system/resources/thumbnails/008/568/878/small/website-page-not-found-error-404-oops-worried-robot-character-peeking-out-of-outer-space-site-crash-on-technical-work-web-design-template-with-chatbot-mascot-cartoon-online-bot-assistance-failure-vector.jpg"
          alt="Page not found"
        />
        <h2 className="text-xl font-semibold text-gray-700 mt-4">Oops! Page Not Found</h2>
      </div>
    </>
  )
}

export default PageNotFound