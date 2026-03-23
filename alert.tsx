'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-white via-secondary/30 to-white py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4">
              <div className="inline-block bg-accent/20 px-4 py-2 rounded-full">
                <span className="text-sm font-medium text-accent-foreground">Chào Mừng Đến Với L'Oréal Vietnam</span>
              </div>
              <h1 className="heading-lg">
                Khám Phá Vẻ Đẹp Thực Sự Của Bạn
              </h1>
              <p className="text-lg text-foreground/70 max-w-lg leading-relaxed">
                Từ các sản phẩm chăm sóc da cao cấp đến các công thức tóc chuyên biệt, L'Oréal mang đến giải pháp làm đẹp toàn diện cho bạn.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Bắt Đầu Tư Vấn AI
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-accent text-accent-foreground hover:bg-accent/10"
              >
                Khám Phá Sản Phẩm
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Sản Phẩm Chính Hãng</p>
                  <p className="text-xs text-foreground/60">100% Xác Thực</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-secondary/40 rounded-full flex items-center justify-center">
                  <span className="text-lg">🚚</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Giao Hàng Nhanh</p>
                  <p className="text-xs text-foreground/60">Miễn Phí Từ 500K</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-secondary/40 to-quaternary/30 rounded-3xl"></div>
            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-80">
              ✨
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
