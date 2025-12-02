import React from 'react'

const Header = () => {
  return (
    <div className='flex items-center justify-between p-8 rounded-3xl m-3 bg-gray-50'>
      <h4 className='bg-black text-white p-3 rounded-2xl ml-8 uppercase' >Target Audience</h4>
      <button className='bg-gray-700 text-amber-50 p-3 rounded-2xl cursor-pointer mr-8 tracking-wider'>Digital Banking Platform</button>
    </div>
  )
}

export default Header
