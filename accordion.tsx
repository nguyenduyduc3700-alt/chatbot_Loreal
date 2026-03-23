'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-black font-serif font-bold">L</span>
              </div>
              <span className="font-serif font-bold text-lg">L'Oréal</span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Khám phá vẻ đẹp thực sự của bạn với những sản phẩm chăm sóc da và tóc cao cấp từ L'Oréal.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm uppercase tracking-wide">Cửa Hàng</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/shop" className="hover:text-white transition-colors">Tất Cả Sản Phẩm</Link></li>
              <li><Link href="/shop?category=skincare" className="hover:text-white transition-colors">Chăm Sóc Da</Link></li>
              <li><Link href="/shop?category=haircare" className="hover:text-white transition-colors">Chăm Sóc Tóc</Link></li>
              <li><Link href="/routines" className="hover:text-white transition-colors">Quy Trình</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm uppercase tracking-wide">Công Ty</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/about" className="hover:text-white transition-colors">Về Chúng Tôi</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Liên Hệ</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Tuyển Dụng</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm uppercase tracking-wide">Hỗ Trợ</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/faq" className="hover:text-white transition-colors">Câu Hỏi Thường Gặp</Link></li>
              <li><Link href="/shipping" className="hover:text-white transition-colors">Vận Chuyển</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Hoàn Trả</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Chính Sách Riêng Tư</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 mb-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-primary-foreground/70">
          <p>&copy; 2024 L'Oréal Vietnam. Tất Cả Quyền Được Bảo Lưu.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Chính Sách Riêng Tư</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Điều Khoản Sử Dụng</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Liên Hệ</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
