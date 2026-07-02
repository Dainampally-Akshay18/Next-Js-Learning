import React from 'react'
import Script from 'next/script'

const page = () => {
  return (
    <div>
        <Script>
            alert("Welcome to contact page")
        </Script>
      <h1>This is contact page</h1>
    </div>
  )
}

export default page

export const metadata= {
  title: "Contact Facebook",
  description: "This is facebook we can connect with word",
};