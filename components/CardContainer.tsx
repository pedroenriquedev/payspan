import { LucideIcon } from 'lucide-react'
import React from 'react'

interface CardContainerProps {
    children?: React.ReactNode,
    title: string,
    Icon?: LucideIcon
}

const CardContainer = ({children, title, Icon}: CardContainerProps) => {
  return (
    <div className='mt-6'>
        <div className="flex items-center mb-3">
                {Icon ? <Icon size={20} /> : ''}
                <h2 className="text-lg ml-3 font-bold">{title}</h2>
        </div>  
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 flex-wrap w-full">
        {children}
        </div>
    </div>

  )
}

export default CardContainer
