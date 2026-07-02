import React from 'react'
import Link from 'next/link'
const Footer = () => {
    return (

        <footer className="flex justify-between gap-2 bg-slate-800 text-white py-4 text-xs" >
            <div className="logo font-bold">copyright © 2023 Facebook. All rights reserved.</div>
            <ul className="flex gap-6">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
            </ul>

        </footer>

    )
}

export default Footer
