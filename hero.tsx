'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import ChatbotButton from '@/components/chatbot-button'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const routines = [
  {
    id: 1,
    title: 'Quy Trình Chăm Sóc Da Khô',
    description: 'Giải pháp dưỡng ẩm chuyên sâu cho da khô và nhạy cảm',
    icon: '💧',
    color: 'from-secondary/30 to-secondary/10',
    steps: [
      {
        name: 'Làm Sạch Nhẹ Nhàng',
        description: 'Sử dụng gel rửa mặt không chứa xà phòng',
        products: ['Gel Rửa Mặt Nhẹ Nhàng'],
        time: '2 phút'
      },
      {
        name: 'Toner Cân Bằng',
        description: 'Giúp cân bằng độ pH da',
        products: ['Toner Cân Bằng Da'],
        time: '1 phút'
      },
      {
        name: 'Dưỡng Ẩm Cô Đặc',
        description: 'Serum vitamin C cho da sáng khỏe',
        products: ['Serum Vitamin C Pro'],
        time: '2 phút'
      },
      {
        name: 'Kem Dưỡng Sâu',
        description: 'Kem dưỡng da ban đêm phục hồi sâu',
        products: ['Kem Dưỡng Da Ban Đêm'],
        time: '2 phút'
      },
      {
        name: 'Bảo Vệ Ban Ngày',
        description: 'Kem chống nắng SPF 50',
        products: ['Kem Chống Nắng SPF 50'],
        time: '2 phút'
      }
    ],
    benefits: ['Da mềm mại', 'Độ ẩm cân bằng', 'Không căng da'],
    duration: '3-4 tuần'
  },
  {
    id: 2,
    title: 'Quy Trình Chăm Sóc Da Dầu',
    description: 'Kiểm soát dầu và làm sạch sâu hiệu quả',
    icon: '🌿',
    color: 'from-tertiary/30 to-tertiary/10',
    steps: [
      {
        name: 'Làm Sạch Sâu',
        description: 'Dầu gội dầu mặt giúp loại bỏ dầu thừa',
        products: ['Gel Rửa Mặt Nhẹ Nhàng'],
        time: '3 phút'
      },
      {
        name: 'Toner Kiểm Soát Dầu',
        description: 'Toner cân bằng và kiểm soát tuyến sebum',
        products: ['Toner Cân Bằng Da'],
        time: '1 phút'
      },
      {
        name: 'Serum Nhẹ',
        description: 'Serum vitamin C không gây nhờn',
        products: ['Serum Vitamin C Pro'],
        time: '2 phút'
      },
      {
        name: 'Kem Kiểm Soát Dầu',
        description: 'Kem dưỡng ẩm nhẹ không gây nhờn',
        products: ['Kem Dưỡng Da Ban Đêm'],
        time: '2 phút'
      },
      {
        name: 'Chống Nắng Bảo Vệ',
        description: 'Kem chống nắng dạng gel nhẹ',
        products: ['Kem Chống Nắng SPF 50'],
        time: '2 phút'
      }
    ],
    benefits: ['Kiểm soát dầu tốt', 'Da sáng mịn', 'Lỗ chân lông mịn'],
    duration: '2-3 tuần'
  },
  {
    id: 3,
    title: 'Quy Trình Chăm Sóc Tóc',
    description: 'Phục hồi và tăng cường độ bóng cho tóc khỏe',
    icon: '✨',
    color: 'from-quaternary/30 to-quaternary/10',
    steps: [
      {
        name: 'Gội Tóc Sâu',
        description: 'Dầu gội Professionnel loại bỏ bụi và dầu',
        products: ['Dầu Gội Professionnel'],
        time: '3 phút'
      },
      {
        name: 'Xả Sâu',
        description: 'Dầu xả chuyên sâu cấp độ ẩm',
        products: ['Dầu Xả Chuyên Sâu'],
        time: '5 phút'
      },
      {
        name: 'Mặt Nạ Tóc',
        description: 'Mặt nạ tóc phục hồi 2 lần/tuần',
        products: ['Mặt Nạ Tóc Phục Hồi'],
        time: '10 phút'
      },
      {
        name: 'Serum Chăm Sóc',
        description: 'Serum chăm sóc tóc khi tóc còn ẩm',
        products: ['Serum Chăm Sóc Tóc'],
        time: '2 phút'
      },
      {
        name: 'Bảo Vệ Tóc',
        description: 'Xịt bảo vệ trước sấy và tạo kiểu',
        products: ['Xịt Bảo Vệ Tóc'],
        time: '2 phút'
      }
    ],
    benefits: ['Tóc mềm mại', 'Độ bóng tự nhiên', 'Tóc chắc khỏe'],
    duration: '3-4 tuần'
  },
  {
    id: 4,
    title: 'Quy Trình Chống Lão Hóa',
    description: 'Căng da và giảm nếp nhăn hiệu quả',
    icon: '👑',
    color: 'from-accent/30 to-accent/10',
    steps: [
      {
        name: 'Tẩy Tế Bào Chết',
        description: 'Tẩy tế bào chết nhẹ nhàng 2 lần/tuần',
        products: ['Gel Rửa Mặt Nhẹ Nhàng'],
        time: '5 phút'
      },
      {
        name: 'Toner Phục Hồi',
        description: 'Toner giúp phục hồi sức sống',
        products: ['Toner Cân Bằng Da'],
        time: '1 phút'
      },
      {
        name: 'Serum Chống Lão Hóa',
        description: 'Serum vitamin C giảm nếp nhăn',
        products: ['Serum Vitamin C Pro'],
        time: '2 phút'
      },
      {
        name: 'Kem Căng Da Ban Đêm',
        description: 'Kem dưỡng da ban đêm giàu dinh dưỡng',
        products: ['Kem Dưỡng Da Ban Đêm'],
        time: '2 phút'
      },
      {
        name: 'Mặt Nạ Sheet Collagen',
        description: 'Mặt nạ collagen 1-2 lần/tuần',
        products: ['Mặt Nạ Sheet Collagen'],
        time: '15 phút'
      }
    ],
    benefits: ['Nếp nhăn mềm', 'Da căng mọng', 'Vẻ ngoài trẻ hơn'],
    duration: '4-6 tuần'
  },
]

export default function RoutinesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-white via-secondary/20 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg">Quy Trình Chăm Sóc Chuyên Biệt</h1>
          <p className="text-lg text-foreground/70 mt-4">Chọn quy trình phù hợp với loại da và tóc của bạn</p>
        </div>
      </section>

      {/* Routines Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {routines.map((routine) => (
              <div key={routine.id} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Info */}
                <div className={`bg-gradient-to-br ${routine.color} rounded-2xl p-8 lg:col-span-1`}>
                  <div className="text-6xl mb-4">{routine.icon}</div>
                  <h2 className="font-serif font-bold text-2xl text-foreground mb-3">
                    {routine.title}
                  </h2>
                  <p className="text-foreground/80 mb-6">
                    {routine.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-6 pb-6 border-b border-foreground/10">
                    <p className="text-xs font-semibold text-foreground/60 uppercase">Lợi Ích:</p>
                    {routine.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="text-sm">✓</span>
                        <span className="text-sm text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Duration */}
                  <div>
                    <p className="text-xs font-semibold text-foreground/60 uppercase mb-1">Thời Gian Hiệu Quả:</p>
                    <p className="text-sm font-medium text-foreground">{routine.duration}</p>
                  </div>
                </div>

                {/* Right: Steps */}
                <div className="lg:col-span-2">
                  <div className="space-y-4">
                    {routine.steps.map((step, idx) => (
                      <Card key={idx} className="p-6 border-border/50 hover:shadow-md transition-shadow">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                              {idx + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold text-foreground mb-1">{step.name}</h4>
                                <p className="text-sm text-foreground/70 mb-3">{step.description}</p>
                              </div>
                              <span className="text-xs font-medium text-foreground/60 whitespace-nowrap ml-2">{step.time}</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {step.products.map((product, pidx) => (
                                <span 
                                  key={pidx}
                                  className="inline-block bg-accent/20 text-accent-foreground text-xs px-3 py-1 rounded-full"
                                >
                                  {product}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Thêm Tất Cả Sản Phẩm Vào Giỏ
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotButton />
    </main>
  )
}
