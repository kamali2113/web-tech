import React, { useState } from 'react'

const FetchApi = () => {
    const[Products,setProduct]=useState([])

    const getproducts=async()=>{
        let response = await fetch('https://fakestoreapi.com/products')
        let data = await response.json()
        setProducts(data)
    }
  return (
    <div>
        <header className='w-full h-20 bg-white shadow-lg flex justify-between items-center px-10'>
            <aside className='w-[20%] h-full flex justify-center items-center gap-2'>
                <span className='text-lg font-semibold'>My</span>
                <span className='text-lg font-semibold text-rose-600'>Products</span>
            </aside>

            <nav className='w-[30%] h-full justify-center items-center'>
                <input type="text" placeholder='search product by name or category' 
                className='border outline-none py-3 px-4 w-[70%] rounded-full placeholder:text-sm 
                focus:ring-2 focus:ring-rose-600 transition text-rose-700'/>
            </nav>
        </header>
        <main className='w-full min-h-[calc(100vh-80px)] bg-amber-700 flex justify-evenly items-center flex-wrap' >
            {/*code for product card */ }

            {Product.map((Product)=>{    
            return

                <div key={Product.id} 
                className='w-[19%] h-100 border-transparent rounded-lg hover:scale-105 transition hover:border
                 hover:border-rose-600 bg-white shoadow-xl'>
                    
                    <figure className='w-full h-[60%] flex justify-center items-center'>
                        <img src="{Product.image}" alt="{Product.title}" className='w-50 h-50 rounded-full object-contain' />
                    </figure>

                    <section className='w-full h-20 border flex flex-col justify-center items-center'>
                        <h2 className='text-xl text-rose-400 font-semibold'> {Product.title.slice(0,25)} </h2>
                        <p className='text-md text-gray-500 font-semibold'> Rating: {Product.rating.rate} </p>
                    </section>

                    <section className='w-full h-20 flex justify-between items-center px-6'>
                        <h2 className='text-lg font-semibold text-blue-600'>price:${Product.price}</h2>
                        <button  onClick={() => TransformStream.success("Product added to the crd")} 
                        className='py-2 px-6 bg-green-700'></button>
                    </section>       
                </div>
                    
                
            })}

        </main>
    </div>
  )
}

export default FetchApi