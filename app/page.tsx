"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ProductGrid from "@/components/product-grid"
import BrandVideos from "@/components/brand-videos"
import RealResults from "@/components/real-results"
import TestimonialsSection from "@/components/testimonials-section"
import NewsletterSection from "@/components/newsletter-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductGrid />
      <BrandVideos />
      <RealResults />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
