'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import ChatbotButton from '@/components/chatbot-button'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-white via-secondary/20 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg">Liên Hệ Chúng Tôi</h1>
          <p className="text-lg text-foreground/70 mt-4">Chúng tôi sẵn sàng giúp bạn</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              {[
                {
                  icon: '📍',
                  title: 'Địa Chỉ',
                  content: 'Tòa nhà Innovation Hub, Quận 1, TP. Hồ Chí Minh, Việt Nam'
                },
                {
                  icon: '📞',
                  title: 'Điện Thoại',
                  content: '+84 (0) 28 3826 7777'
                },
                {
                  icon: '✉️',
                  title: 'Email',
                  content: 'support@loreal-vietnam.com.vn'
                },
                {
                  icon: '🕐',
                  title: 'Giờ Làm Việc',
                  content: 'Thứ 2 - Thứ 7: 8:00 - 18:00\nThứ Chủ Nhật: Đóng cửa'
                }
              ].map((item, idx) => (
                <Card key={idx} className="p-6 border-border/50">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/70 whitespace-pre-line">{item.content}</p>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8 border-border/50">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Họ và Tên
                      </label>
                      <Input 
                        placeholder="Nhập họ và tên"
                        className="bg-input border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input 
                        type="email"
                        placeholder="Nhập email"
                        className="bg-input border-border"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Chủ Đề
                    </label>
                    <Input 
                      placeholder="Nhập chủ đề"
                      className="bg-input border-border"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nội Dung
                    </label>
                    <Textarea 
                      placeholder="Nhập nội dung tin nhắn"
                      rows={6}
                      className="bg-input border-border resize-none"
                    />
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                    Gửi Tin Nhắn
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotButton />
    </main>
  )
}
