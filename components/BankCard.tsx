import React from 'react'
import Card from './Card'
import { LucideIcon } from 'lucide-react'

interface BankCardProps {
    title: string,
    account_type: string,
    balance: string,
    Icon?: LucideIcon
}

const BankCard = ({title, account_type, balance, Icon}: BankCardProps) => {
    return (
        <Card title={title} Icon={Icon}>
        <div className="flex justify-between w-full">
        <span className="opacity-70">{account_type}</span>
        <span>{balance}</span>
        </div>
        </Card>
    )
}

export default BankCard
