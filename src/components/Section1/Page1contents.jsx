import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'

const Page1contents = () => {
  return (
    <div className='py-10  px-18 flex gap-10 items-center h-[90vh] -mt-6'>
      <Leftcontent></Leftcontent>
      <RightContent></RightContent>
    </div>
  )
}

export default Page1contents
