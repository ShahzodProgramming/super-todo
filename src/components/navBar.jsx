import React from 'react'



import { Link, NavLink } from 'react-router'
export const NavBar = () => {
  return (
    <nav className='flex flex-col border border text-black gap-5 m-auto max-w-xl h-screen fixed top-0 left-0 '>
        <Link className='hover:underline' to={'Shops'}>Shopping</Link>
        <Link className='hover:underline' to={'Frontend'}>Frontend</Link>
        <Link className='hover:underline' to={'Films'}>Films</Link>
    </nav>
  )
}
