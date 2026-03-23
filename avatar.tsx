'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const routines = [
  {
    id: 1,
    title: 'Quy Trình Cho Da Khô',
    description: 'Giải pháp dưỡng ẩm chuyên sâu cho da khô và nhạy cảm',
    steps: ['Làm sạch nhẹ nhàng', 'Dưỡng ẩm cô đặc', 'Bảo vệ chuyên sâu'],
    icon: '💧',
    color: 'from-secondary/30 to-secondary/10'
  },
  {
    id: 2,
    title: 'Quy Trình Cho Da Dầu',
    description: 'Kiểm soát dầu và làm sạch sâu hiệu quả',
    steps: ['Làm sạch sâu', 'Cân bằng độ ẩm', 'Bảo vệ nhẹ nhàng'],
    icon: '🌿',
    color: 'from-tertiary/30 to-tertiary/10'
  },
  {
    id: 3,
    title: 'Quy Trình Chăm Sóc Tóc',
    description: 'Phục hồi và tăng cường độ bóng cho tóc khỏe',
    steps: ['Gội kỹ lưỡng', 'Xả sâu', 'Dưỡng tóc'],
    icon: '✨',
    color: 'from-quaternary/30 to-quaternary/10'
  },
  {
    id: 4,
    title: 'Quy Trình Chống Lão Hóa',
    description: 'Căng da và giảm nếp nhăn hiệu quả',
    steps: ['Tẩy tế bào chết', 'Dưỡng chống lão', 'Chống nắng bảo vệ'],
    icon: '👑',
    color: 'from-accent/30 to-accent/10'
  },
]

export default function RoutinesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block bg-tertiary/40 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium text-tertiary-foreground">Quy Trình Chăm Sóc</span>
          </div>
          <h2 className="heading-md mb-4">
            Quy Trình Chăm Sóc Chuyên Biệt
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Chọn quy trình phù hợp với loại da và tóc của bạn để đạt kết quả tốt nhất.
          </p>
        </div>

        {/* Routines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {routines.map((routine) => (
            <Card 
              key={routine.id} 
              className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300"
            >
              <div className={`bg-gradient-to-br ${routine.color} p-8`}>
                <div className="text-5xl mb-4">{routine.icon}</div>
                <h3 className="font-serif font-semibold text-xl text-foreground mb-2">
                  {routine.title}
                </h3>
                <p className="text-sm text-foreground/70 mb-6">
                  {routine.description}
                </p>

                {/* Steps */}
                <div className="space-y-3 mb-6">
                  {routine.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/40 flex items-center justify-center text-xs font-bold text-foreground flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-foreground">{step}</p>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="sm"
                >
                  Tìm Hiểu Chi Tiết
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Consultation CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary via-accent/10 to-secondary/20 rounded-2xl p-12 text-center">
          <h3 className="font-serif font-semibold text-2xl md:text-3xl text-foreground mb-4">
            Không Chắc Chọn Quy Trình Nào?
          </h3>
          <p className="text-lg text-foreground/70 mb-6 max-w-2xl mx-auto">
            Hãy để trợ lý AI của chúng tôi giúp bạn tìm quy trình chăm sóc hoàn hảo dựa trên nhu cầu riêng của bạn.
          </p>
          <Button 
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Tư Vấn Miễn Phí Với AI
          </Button>
        </div>
      </div>
    </section>
  )
}
