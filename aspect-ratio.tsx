'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'Serum Vitamin C Pro',
    category: 'Chăm Sóc Da',
    price: '850,000 VNĐ',
    rating: 4.8,
    image: '💎',
    badge: 'Bán Chạy'
  },
  {
    id: 2,
    name: 'Dầu Gội Professionnel',
    category: 'Chăm Sóc Tóc',
    price: '650,000 VNĐ',
    rating: 4.7,
    image: '✨',
    badge: 'Mới'
  },
  {
    id: 3,
    name: 'Kem Dưỡng Da Ban Đêm',
    category: 'Chăm Sóc Da',
    price: '920,000 VNĐ',
    rating: 4.9,
    image: '🌙',
    badge: 'Phổ Biến'
  },
  {
    id: 4,
    name: 'Mặt Nạ Tóc Phục Hồi',
    category: 'Chăm Sóc Tóc',
    price: '480,000 VNĐ',
    rating: 4.6,
    image: '🌸',
    badge: null
  },
]

export default function ProductShowcase() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block bg-secondary/40 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium text-secondary-foreground">Sản Phẩm Nổi Bật</span>
          </div>
          <h2 className="heading-md mb-4">
            Những Sản Phẩm Yêu Thích Nhất
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Khám phá những sản phẩm chăm sóc da và tóc cao cấp được yêu thích bởi hàng triệu khách hàng trên toàn thế giới.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50">
              {/* Product Image */}
              <div className="relative bg-gradient-to-br from-secondary/20 via-tertiary/15 to-quaternary/20 aspect-square flex items-center justify-center overflow-hidden">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
                {product.badge && (
                  <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-foreground/60 mb-1">{product.category}</p>
                  <h3 className="font-serif font-semibold text-base text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <span className="text-xs text-foreground/50">(128)</span>
                </div>

                {/* Price and Button */}
                <div className="space-y-3 pt-2 border-t border-border/30">
                  <p className="text-lg font-bold text-primary">{product.price}</p>
                  <Button 
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm"
                    size="sm"
                  >
                    Mua Ngay
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="flex justify-center mt-12">
          <Link href="/shop">
            <Button 
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/5"
            >
              Xem Tất Cả Sản Phẩm →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
