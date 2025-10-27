'use client'

import { useCartStore, useUIStore } from "@/store"
import Link from "next/link"
import { useEffect, useState } from "react"
import { IoCarOutline, IoCartOutline, IoSearchOutline } from "react-icons/io5"



export const TopMenu = () => {

  const openSideMenu = useUIStore( state => state.openSideMenu);
  const totalItemsInCart = useCartStore( state => state.getTotalItems() ); 

  const [loaded, setLoaded] = useState(false);

  useEffect(()=>{
    setLoaded(true);
  }, [])

  return (
    <nav className="flex px-5 justify-between items-center w-full bg-gray-100">
                        {/* Logo*/}
        <div>
            <Link
            href="/">
                <span className="font-bold">Teslo</span>
                <span className="font-bold"> | Shop</span>
            </Link>
        </div>

                    
                    {/* Center Menu */}
        <div className="hidden sm:block">
            <Link className="m-2 p-2 rounded-md transition-all hover:bg-gray-200" href="/gender/men">Hombres</Link>
            <Link className="m-2 p-2 rounded-md transition-all hover:bg-gray-200" href="/gender/women">Mujeres</Link>
            <Link className="m-2 p-2 rounded-md transition-all hover:bg-gray-200" href="/gender/kid">Niños</Link>
        </div>


                {/* search, cart, menu */}
        <div className="flex items-center">
            
            <Link href="/search" className="mx-2">
                <IoSearchOutline className="w-6 h-6"/>
            </Link>

            
            <Link href={
                ((totalItemsInCart === 0) && loaded)
                    ? '/empty'
                    : "/cart"
            }  className="mx-2">
                <div className="relative">
                    {
                        ( loaded && totalItemsInCart > 0) && (
                            <span className="absolute text-xs px-1 rounded-full font-bold -top-2 -right-2 bg-blue-700 text-white">
                                {totalItemsInCart}
                            </span>
                        )
                    }
                    
                    <IoCartOutline className="w-6 h-6"/>
                </div>
                
            </Link>

            <button
            //todo: aqui llamamos la funcion
            onClick={openSideMenu}
            className="m-2 p-2 rounded-md transition-all hover:bg-gray-200">
                Menu
            </button>





        </div>








    </nav>
  )
}
