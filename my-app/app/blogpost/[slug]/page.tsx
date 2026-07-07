"use client"

import React from 'react'
import {useParams} from 'next/navigation'
const page = () => {

    const parms=useParams();
    return (
    <div>
      <div>Slug: {parms.slug}</div>
    </div>
  )
}

export default page
