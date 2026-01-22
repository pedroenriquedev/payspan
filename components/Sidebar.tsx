'use client'
import Link from 'next/link'
import React from 'react'
import { AuthButton } from './auth-button'
import { ThemeSwitcher } from './theme-switcher'
import { usePathname } from 'next/navigation'

interface SidebarProps {
    children: React.ReactNode;
}

const Sidebar = ({children}: SidebarProps) => {
    const pathname = usePathname();
  return (
    <section className="sidebar">
      <nav className="flex flex-col gap-4">
        <Link href="/" className="mb-12 cursor-pointer flex items-center gap-2">
          <h1 className="text-2xl font-black uppercase">Payspan</h1>
        </Link>
        
          Nav
      </nav>        
          
        

        <footer className="text-xs">
          <p>
            In development
          </p>
          {children}
        </footer>
      </section>
  )
}

export default Sidebar
