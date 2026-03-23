'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import ChatbotButton from '@/components/chatbot-button'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const allProducts = [
  // Skincare
  {
    id: 1,
    name: 'Serum Vitamin C Pro',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 850000,
    rating: 4.8,
    image: '💎',
    badge: 'Bán Chạy',
    description: 'Serum vitamin C chuyên sâu giúp sáng da và giảm nếp nhăn'
  },
  {
    id: 3,
    name: 'Kem Dưỡng Da Ban Đêm',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 920000,
    rating: 4.9,
    image: '🌙',
    badge: 'Phổ Biến',
    description: 'Kem dưỡng ẩm chuyên sâu dành cho ban đêm'
  },
  {
    id: 5,
    name: 'Toner Cân Bằng Da',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 450000,
    rating: 4.6,
    image: '💧',
    badge: null,
    description: 'Toner giúp cân bằng độ ẩm và làm sạch sâu'
  },
  {
    id: 7,
    name: 'Mặt Nạ Sheet Collagen',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 350000,
    rating: 4.7,
    image: '✨',
    badge: 'Mới',
    description: 'Mặt nạ collagen giúp tái tạo và dưỡng ẩm'
  },
  {
    id: 9,
    name: 'Kem Chống Nắng SPF 50',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 580000,
    rating: 4.8,
    image: '☀️',
    badge: null,
    description: 'Kem chống nắng tổng hợp bảo vệ 12 tiếng'
  },
  {
    id: 11,
    name: 'Gel Rửa Mặt Nhẹ Nhàng',
    category: 'skincare',
    type: 'Chăm Sóc Da',
    price: 280000,
    rating: 4.5,
    image: '🧴',
    badge: null,
    description: 'Gel rửa mặt không chứa xà phòng, dễ chịu'
  },

  // Haircare
  {
    id: 2,
    name: 'Dầu Gội Professionnel',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 650000,
    rating: 4.7,
    image: '✨',
    badge: 'Mới',
    description: 'Dầu gội chuyên sâu giúp tóc mềm mại và bóng khỏe'
  },
  {
    id: 4,
    name: 'Mặt Nạ Tóc Phục Hồi',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 480000,
    rating: 4.6,
    image: '🌸',
    badge: null,
    description: 'Mặt nạ tóc phục hồi sâu cho tóc khô hư tổn'
  },
  {
    id: 6,
    name: 'Dầu Xả Chuyên Sâu',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 380000,
    rating: 4.7,
    image: '💆‍♀️',
    badge: 'Bán Chạy',
    description: 'Dầu xả giúp tóc mềm mịn và dễ chải'
  },
  {
    id: 8,
    name: 'Serum Chăm Sóc Tóc',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 520000,
    rating: 4.8,
    image: '💎',
    badge: null,
    description: 'Serum tóc tăng độ bóng và bảo vệ'
  },
  {
    id: 10,
    name: 'Xịt Bảo Vệ Tóc',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 320000,
    rating: 4.6,
    image: '🎯',
    badge: null,
    description: 'Xịt bảo vệ tóc trước máy sấy và kiểu tóc'
  },
  {
    id: 12,
    name: 'Mưa Dưỡng Tóc',
    category: 'haircare',
    type: 'Chăm Sóc Tóc',
    price: 420000,
    rating: 4.5,
    image: '🌧️',
    badge: null,
    description: 'Mưa dưỡng tóc giúp khôi phục độ mềm mại'
  },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredProducts = selectedCategory === 'all' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedCategory)

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-br from-white via-secondary/20 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg">Cửa Hàng L'Oréal Vietnam</h1>
          <p className="text-lg text-foreground/70 mt-4">Khám phá toàn bộ sản phẩm chăm sóc da và tóc</p>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              Tất Cả Sản Phẩm ({allProducts.length})
            </button>
            <button
              onClick={() => setSelectedCategory('skincare')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'skincare'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-tertiary text-tertiary-foreground hover:bg-tertiary/80'
              }`}
            >
              Chăm Sóc Da ({allProducts.filter(p => p.category === 'skincare').length})
            </button>
            <button
              onClick={() => setSelectedCategory('haircare')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === 'haircare'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-quaternary text-quaternary-foreground hover:bg-quaternary/80'
              }`}
            >
              Chăm Sóc Tóc ({allProducts.filter(p => p.category === 'haircare').length})
            </button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50"
              >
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
                    <p className="text-xs font-medium text-foreground/60 mb-1">{product.type}</p>
                    <h3 className="font-serif font-semibold text-base text-foreground line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-foreground/60 mt-2">{product.description}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium text-foreground">{product.rating}</span>
                    <span className="text-xs text-foreground/50">(96)</span>
                  </div>

                  {/* Price and Button */}
                  <div className="space-y-3 pt-2 border-t border-border/30">
                    <p className="text-lg font-bold text-primary">
                      {(product.price / 1000).toFixed(0)}K VNĐ
                    </p>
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
        </div>
      </section>

      <Footer />
      <ChatbotButton />
    </main>
  )
}
