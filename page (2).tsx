'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import ChatbotButton from '@/components/chatbot-button'
import { Card } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-white via-secondary/20 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg">Về L'Oréal Vietnam</h1>
          <p className="text-lg text-foreground/70 mt-4">Khám phá câu chuyện của chúng tôi</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="heading-sm mb-4">Câu Chuyện Của Chúng Tôi</h2>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  L'Oréal Vietnam là chi nhánh của tập đoàn hàng đầu thế giới về sản phẩm chăm sóc da, tóc và làm đẹp. 
                  Chúng tôi cam kết mang đến những sản phẩm chất lượng cao nhất cho khách hàng Việt Nam.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Với hơn 100 năm kinh nghiệm, L'Oréal đã trở thành biểu tượng của đổi mới, chất lượng và tính bền vững.
                </p>
              </div>

              <div>
                <h2 className="heading-sm mb-4">Giá Trị Cốt Lõi</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { icon: '✨', title: 'Đổi Mới', desc: 'Chúng tôi luôn tìm kiếm những cách mới để cải thiện cuộc sống của bạn' },
                    { icon: '❤️', title: 'Chất Lượng', desc: 'Mỗi sản phẩm được kiểm tra chất lượng cao nhất' },
                    { icon: '🌍', title: 'Bền Vững', desc: 'Cam kết với môi trường và xã hội' }
                  ].map((value, idx) => (
                    <Card key={idx} className="p-6 text-center border-border/50">
                      <div className="text-5xl mb-4">{value.icon}</div>
                      <h3 className="font-serif font-semibold text-lg text-foreground mb-2">{value.title}</h3>
                      <p className="text-sm text-foreground/70">{value.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="heading-sm mb-4">Tại Sao Chọn L'Oréal?</h2>
                <ul className="space-y-3">
                  {[
                    'Sản phẩm chính hãng 100% từ hãng',
                    'Tư vấn chuyên sâu từ các chuyên gia',
                    'Giao hàng nhanh chóng và an toàn',
                    'Chính sách hoàn tiền 30 ngày',
                    'Hỗ trợ khách hàng 24/7'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="text-accent text-xl">✓</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotButton />
    </main>
  )
}
