"use client"

import React from 'react'
import {usePathname} from 'next/navigation'
import {useParams} from 'next/navigation'
const Navbar = () => {

  const pathname = usePathname();

  const parms=useParams();
  return (
    <div>
      <div>Navbar</div>
      <div>Current Path: {pathname}</div>


    </div>
  )
}

export default Navbar