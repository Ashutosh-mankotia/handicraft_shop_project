import React from 'react'
import Image from 'next/image'
const ImagePage = () => {
  return (
   <>
   {/* <Image 
  src="https://thebombaystore.com/cdn/shop/files/The_Bombay_Stores_Website_Revised13022024-41_1024x1024.jpg?v=1712150209"
  alt=''
  height={500}
  width={400}
  /> */}
{/* <h1>helllooo</h1> */}
    {/* <Image
    src="banner.jpg"
    alt="Banner"
    fill
    style={{ objectFit: 'cover' }}
    sizes="(max-width: 768px) 100vw, 50vw"
  /> */}
  <div className='flex justify-center items-center ' >

<img src="https://thebombaystore.com/cdn/shop/files/The_Bombay_Stores_Website_Revised13022024-41_1024x1024.jpg?v=1712150209" alt="" className='rounded-3xl w-full m-8'  />
  </div>
   
   </>
  )
}
// className='h-[450px] px-10 py-5 mt-9 rounded-10xl'
export default ImagePage