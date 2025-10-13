import React from 'react'

const Card = () => {
    return (
        <div className='bg-white max-w-2xs rounded-3xl m-2 overflow-hidden shadow-2xl sm:flex sm:max-w-2xl sm:items-center '>
            <div className=''>
                <img src="https://images.pexels.com/photos/17104695/pexels-photo-17104695.jpeg" alt='' className=" object-cover sm:h-70 " />
            </div>
            <div className='px-4 my-4 sm:gap-2.5 sm:w-1/2'>
                <h1 className='text-center font-bold text-[20px] sm:text-left '>Elegant Ceramic Vase</h1>
                <p className='mt-1.5'> minu Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repreh enderitvo luptates?, quibusdam <span className=' text-white bg-cyan-700 px-2.5 py-[1px] rounded-[5px]'>necessitatibus</span>voluptatibus optio, officiis excepturi iusto? Officiis, molestiae a.s i Lorem ipsum dolor sit, amet consectetur adipisicing elitilique corporis?</p>
            </div>
        </div>
    )
}

export default Card