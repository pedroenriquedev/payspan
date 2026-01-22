import React from 'react'

interface CardBoxProps {
    title: string,
    amount: string
}

const CardBox = ({title, amount}: CardBoxProps) => {
  return (
    <div className="w-full">
        <h3 className="uppercase text-sm">{title}</h3>
        <span className="font-bold tracking-wider">{amount}</span>
    </div>
  )
}

export default CardBox
