import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'
import React from 'react'

interface CardProps {
    title: string,
    Icon?: LucideIcon,
    children?: React.ReactNode
}

const Card = ({title, Icon, children} : CardProps) => {
  return (
    <div className="bg-zinc-50 min-w-80 max-w-full flex-grow px-6 py-4 rounded-md flex flex-col justify-between ">
        <div className="flex items-center">
            {Icon ? <Icon size={20} /> : ''}
            <h2 className={`text-lg ${cn(Icon ? 'ml-3' : '')}  font-bold`}>{title}</h2>
        </div>
        {children}
    </div>
  )
}

export default Card
