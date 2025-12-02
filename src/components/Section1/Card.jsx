import React from 'react'

const Card = (props) => {
  return (
    <div className='bg-white rounded-2xl shadow-lg p-6 w-[320px] h-[500px] mt-10 ml-10 mr-3 gap-5 relative overflow-hidden border-2 border-black'>

      <div className="absolute inset-0 bg-cover bg-center opacity-30"
         style={{ backgroundImage: `url(${props.image})` }}
      ></div>
      <h1 className='w-12 h-12 rounded-full border-2 border-black flex items-center bg-white justify-center text-2xl font-bold mt-15  p-5 ml-14'>{props.id}</h1>
      <p className='px-7 mt-10 text-lg leading-relaxed text-gray-700 font-medium p-4 rounded-xl'>{props.description}</p>
      <button style={{backgroundColor:props.color}} className='bg-blue-500 hover:bg-blue-600 text-black text-2xl px-4 py-2 rounded-lg mt-1 w-full'>{props.button}</button>
      <div className='arraow'></div>
    </div>
  )
}

export default Card
