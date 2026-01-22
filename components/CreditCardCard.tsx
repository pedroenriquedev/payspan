import { LucideIcon } from 'lucide-react'
import React from 'react'
import Card from './Card'
import { Progress } from './ui/progress'
import { fmtPercentFromWhole, fmtUSD } from '@/lib/format'

interface CreditCardProps {
    title: string,
    last_digits: string,
    balance: number,
    limit: number,
    apr: string,
    Icon?: LucideIcon
}

const CreditCardCard = ({title, last_digits, balance, limit, Icon, apr }: CreditCardProps) => {
    const utilization = fmtPercentFromWhole((balance/limit)* 100);
    return (
        <Card title={title} Icon={Icon}>
        <div className="flex justify-between w-full items-center">
            <span className="opacity-70 text-xs">{last_digits} &#8226; {apr}</span>
            <div className='flex flex-col items-end tracking-wider'>
                <p className='text-sm font-bold'>{fmtUSD(balance)}</p>
                <p className='text-xs'>of {fmtUSD(limit)}</p> 
            </div>
        </div>
        <div className="mt-5">
              {/* other params: max, getValueLabel(function) */}
              <div className="flex justify-between text-xs opacity-50 mb-2">
                <span>Credit utilization</span>
                <span>{utilization}</span>
              </div>
              <Progress value={(balance/limit)* 100} className="h-4" />
            </div>
        </Card>
    )
}

export default CreditCardCard
