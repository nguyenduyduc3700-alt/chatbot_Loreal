'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-serif font-bold text-lg">L</span>
          </div>
          <span className="font-serif font-bold text-xl text-primary hidden sm:inline">L'Oréal</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Trang Chủ
          </Link>
          <Link href="/shop" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Cửa Hàng
          </Link>
          <Link href="/routines" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Quy Trình Chăm Sóc
          </Link>
          <Link href="/about" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
            Về Chúng Tôi
          </Link>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Button className="hidden sm:inline-flex bg-accent text-accent-foreground hover:bg-accent/90">
            Mua Ngay
          </Button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm font-medium text-foreground hover:text-accent py-2">
            Trang Chủ
          </Link>
          <Link href="/shop" className="block text-sm font-medium text-foreground hover:text-accent py-2">
            Cửa Hàng
          </Link>
          <Link href="/routines" className="block text-sm font-medium text-foreground hover:text-accent py-2">
            Quy Trình Chăm Sóc
          </Link>
          <Link href="/about" className="block text-sm font-medium text-foreground hover:text-accent py-2">
            Về Chúng Tôi
          </Link>
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 mt-2">
            Mua Ngay
          </Button>
        </div>
      )}
    </header>
  )
}
