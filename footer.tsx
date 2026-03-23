'use client'

import Header from '@/components/header'
import Hero from '@/components/hero'
import ProductShowcase from '@/components/product-showcase'
import RoutinesSection from '@/components/routines-section'
import Testimonials from '@/components/testimonials'
import ChatbotButton from '@/components/chatbot-button'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductShowcase />
      <RoutinesSection />
      <Testimonials />
      <Footer />
      <ChatbotButton />
    </main>
  )
}
