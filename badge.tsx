'use client'

import { Card } from '@/components/ui/card'

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Hương Ly',
    role: 'Khách Hàng Thường Xuyên',
    content: 'Những sản phẩm L\'Oréal thực sự đã thay đổi da của tôi. Sau 4 tuần sử dụng, làn da tôi sáng mịn hơn rất nhiều.',
    rating: 5,
    avatar: '👩'
  },
  {
    id: 2,
    name: 'Trần Minh Anh',
    role: 'Chuyên Gia Chăm Sóc',
    content: 'Tôi yêu thích cách L\'Oréal tư vấn. Trợ lý AI giúp tôi hiểu rõ nhu cầu da tóc của mình hơn bao giờ hết.',
    rating: 5,
    avatar: '👩‍⚕️'
  },
  {
    id: 3,
    name: 'Phạm Thúy Ngân',
    role: 'Khách Hàng Thường Xuyên',
    content: 'Dịch vụ giao hàng nhanh, sản phẩm chính hãng 100%. Tôi rất hài lòng với chất lượng và giá cả.',
    rating: 4.5,
    avatar: '👩‍🦰'
  },
  {
    id: 4,
    name: 'Vũ Thị Hồng Nhung',
    role: 'Chuyên Gia Tóc',
    content: 'Quy trình chăm sóc tóc của L\'Oréal rất hiệu quả. Tóc của tôi mềm mại và khỏe hơn từng ngày.',
    rating: 5,
    avatar: '💇‍♀️'
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-white via-secondary/10 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block bg-quaternary/40 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium text-quaternary-foreground">Đánh Giá Khách Hàng</span>
          </div>
          <h2 className="heading-md mb-4">
            Cảm Nhận Từ Khách Hàng
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Hàng nghìn khách hàng tin tưởng L\'Oréal Vietnam cho nhu cầu chăm sóc da và tóc của họ.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="p-6 border-border/50 hover:shadow-md transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(Math.round(testimonial.rating))].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>

              {/* Content */}
              <p className="text-sm text-foreground/80 mb-5 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 flex items-center justify-center text-xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-foreground/60">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Guide */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '1', title: 'Chọn Sản Phẩm', desc: 'Duyệt qua danh sách hoặc nhận tư vấn AI' },
            { step: '2', title: 'Thêm Vào Giỏ', desc: 'Chọn số lượng và kiểu dáng yêu thích' },
            { step: '3', title: 'Thanh Toán', desc: 'Chọn phương thức thanh toán an toàn' },
            { step: '4', title: 'Giao Hàng', desc: 'Nhận hàng tại nhà trong 2-3 ngày' },
          ].map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="w-14 h-14 mx-auto bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xl font-bold mb-3">
                {item.step}
              </div>
              <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
              <p className="text-sm text-foreground/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
