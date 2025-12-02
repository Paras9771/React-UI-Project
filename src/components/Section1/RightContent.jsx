import React from 'react'
import Card from './Card'

const RightContent = () => {
  const customerData = [
  {
    id: 1,
    title: "Prime Customer",
    color:"royalblue",
    description:
      "Prime Customer, that have access to bank credit and are satisfied with the current product.",
    button: "Satisfied",
    bgImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf"
  },
  {
    id: 2,
    title: "Regular Customer",
    color: "green",
    description:
      "Regular customers who sometimes use banking credit and are moderately service.",
    button: "Neutral",
    bgImage: "https://images.unsplash.com/photo-1503264116251-35a269479413"
  },
  {
    id: 3,
    color:"red",
    title: "New Customer",
    description:
      "New customers who have just started using services and are exploring product useful.",
    button: "Exploring",
    bgImage: "https://images.unsplash.com/photo-1521790797524-b2497295b8a0"
  },
];
  return (
    <div id = 'right'className='w-auto  text-black h-full flex justify-around overflow-x-auto rounded-4xl p-6 flex-nowrap'>
      {customerData.map(function (elem) {
        return <Card id = {elem.id} description = {elem.description} image = {elem.bgImage} button = {elem.button} color = {elem.color}>
        </Card>
      })}
    </div>
  )
}

export default RightContent
