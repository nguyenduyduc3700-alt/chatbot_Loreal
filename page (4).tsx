'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import ChatbotButton from '@/components/chatbot-button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'Các sản phẩm của L\'Oréal có chính hãng không?',
    answer: 'Có, tất cả sản phẩm được cung cấp trực tiếp từ L\'Oréal và có chứng chỉ xác thực. Chúng tôi cam kết 100% chính hãng hoặc hoàn tiền.'
  },
  {
    question: 'Thời gian giao hàng là bao lâu?',
    answer: 'Chúng tôi giao hàng trong 2-3 ngày làm việc tại Hà Nội và Hồ Chí Minh. Các địa điểm khác có thể mất 3-5 ngày. Giao hàng miễn phí cho đơn hàng từ 500,000 VNĐ trở lên.'
  },
  {
    question: 'Làm cách nào để trả lại sản phẩm?',
    answer: 'Bạn có thể hoàn trả sản phẩm trong vòng 30 ngày từ ngày nhận hàng. Sản phẩm phải chưa được sử dụng và đóng gói nguyên bản. Chúng tôi sẽ hoàn lại tiền hoặc trao đổi sản phẩm.'
  },
  {
    question: 'Tôi cần loại da gì để chọn sản phẩm?',
    answer: 'Chúng tôi có các quy trình chăm sóc cho tất cả loại da: khô, dầu, hỗn hợp và nhạy cảm. Bạn có thể tư vấn với AI chatbot hoặc liên hệ đội ngũ chuyên gia của chúng tôi để được hướng dẫn chi tiết.'
  },
  {
    question: 'Có hỗ trợ khách hàng 24/7 không?',
    answer: 'Có, chúng tôi cung cấp hỗ trợ khách hàng 24/7 qua chatbot AI và email. Đội ngũ hỗ trợ của chúng tôi sẵn sàng trả lời mọi câu hỏi của bạn.'
  },
  {
    question: 'Sản phẩm có phù hợp cho da nhạy cảm không?',
    answer: 'Nhiều sản phẩm của L\'Oréal được thiết kế cho da nhạy cảm. Chúng không chứa xà phòng, hypoallergenic và đã được kiểm tra da. Vui lòng kiểm tra mô tả sản phẩm hoặc tư vấn với chuyên gia.'
  },
  {
    question: 'Tôi có thể thanh toán bằng cách nào?',
    answer: 'Chúng tôi chấp nhận thanh toán qua thẻ tín dụng, thẻ ghi nợ, ví điện tử (Momo, ZaloPay) và chuyển khoản ngân hàng. Tất cả giao dịch được bảo mật 100%.'
  },
  {
    question: 'Làm thế nào để dùng sản phẩm chính xác?',
    answer: 'Mỗi sản phẩm đều có hướng dẫn chi tiết trên bao bì. Bạn cũng có thể xem các quy trình chăm sóc của chúng tôi hoặc tư vấn với AI để được hướng dẫn từng bước.'
  }
]

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-white via-secondary/20 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="heading-lg">Câu Hỏi Thường Gặp</h1>
          <p className="text-lg text-foreground/70 mt-4">Tìm câu trả lời cho những câu hỏi của bạn</p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem 
                key={idx} 
                value={`item-${idx}`}
                className="border border-border rounded-lg px-6 data-[state=open]:bg-secondary/10"
              >
                <AccordionTrigger className="hover:no-underline py-4 text-lg font-semibold text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Additional Help */}
          <div className="mt-16 bg-gradient-to-r from-accent/20 to-secondary/20 rounded-2xl p-8 text-center">
            <h3 className="font-serif font-bold text-2xl text-foreground mb-3">
              Không tìm thấy câu trả lời?
            </h3>
            <p className="text-foreground/70 mb-6">
              Hãy liên hệ với chúng tôi hoặc tư vấn với AI chatbot để được giúp đỡ thêm.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                Liên Hệ Chúng Tôi
              </a>
              <button className="inline-block px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors font-medium">
                Chat Với AI
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatbotButton />
    </main>
  )
}
