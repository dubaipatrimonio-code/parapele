"use client"

import { Button } from "@/components/ui/button"
import { Users, Star, Truck } from "lucide-react"
import { useState } from "react"
import ReviewsPopup from "@/components/reviews-popup"
import ResultsPopup from "@/components/results-popup"

export default function Hero() {
  const [isReviewsOpen, setIsReviewsOpen] = useState(false)
  const [isResultsOpen, setIsResultsOpen] = useState(false)

  const openResultsPopup = () => {
    setIsResultsOpen(true)
  }

  const openReviewsPopup = () => {
    setIsReviewsOpen(true)
  }

  return (
    <>
      <section className="px-4 sm:px-6 py-12 sm:py-14 md:py-16 lg:py-20 pb-8 sm:pb-10 md:pb-12 bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto text-center space-y-4 sm:space-y-6 md:space-y-8">
          <div className="inline-block px-4 py-1.5 bg-black/5 rounded-full border border-black/10">
            <p className="text-[10px] sm:text-xs font-semibold text-foreground tracking-wide">GLOW UP GARANTIDO</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
            <span className="font-medium">Sucesso No TikTok</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-[1.1] sm:leading-[1.15] tracking-tight px-2 sm:px-4">
            Pele firme. Sem marcas. Textura flawless.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2 sm:px-4 leading-relaxed">
            Rotina simples, ativos potentes e resultados que aparecem sem filtro. Sua pele merece isso.
          </p>

          <div className="flex flex-row justify-center items-center gap-3 sm:gap-4 md:gap-6 py-4 sm:py-4 md:py-5 px-3 sm:px-6 md:px-6 bg-black/5 rounded-xl sm:rounded-2xl mx-auto w-fit max-w-full">
            <div className="flex flex-col items-center gap-0.5 sm:gap-1 min-w-[65px] sm:min-w-[85px] md:min-w-[90px]">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 text-foreground mb-0.5" />
              <span className="font-bold text-foreground text-sm sm:text-base md:text-base">50K+</span>
              <span className="text-muted-foreground text-[10px] sm:text-xs md:text-xs">Clientes</span>
            </div>
            <div className="w-px h-10 sm:h-10 md:h-12 bg-border" />
            <div className="flex flex-col items-center gap-0.5 sm:gap-1 min-w-[65px] sm:min-w-[85px] md:min-w-[90px]">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 text-foreground fill-foreground mb-0.5" />
              <span className="font-bold text-foreground text-sm sm:text-base md:text-base">4.8/5.0</span>
              <span className="text-muted-foreground text-[10px] sm:text-xs md:text-xs">Avaliação</span>
            </div>
            <div className="w-px h-10 sm:h-10 md:h-12 bg-border" />
            <div className="flex flex-col items-center gap-0.5 sm:gap-1 min-w-[65px] sm:min-w-[85px] md:min-w-[90px]">
              <Truck className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 text-foreground mb-0.5" />
              <span className="font-bold text-foreground text-[11px] sm:text-sm md:text-sm whitespace-nowrap">
                Frete Grátis
              </span>
              <span className="text-muted-foreground text-[10px] sm:text-xs md:text-xs whitespace-nowrap">
                Todo O Brasil
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-3 md:gap-4 pt-4 sm:pt-5 md:pt-6 px-4">
            <Button
              onClick={openResultsPopup}
              className="bg-foreground hover:bg-foreground/90 text-background px-6 sm:px-8 md:px-10 py-5 sm:py-5 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-base shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
            >
              Resultados reais
            </Button>
            <Button
              onClick={openReviewsPopup}
              variant="outline"
              className="px-6 sm:px-8 md:px-10 py-5 sm:py-5 md:py-5 rounded-full border-2 border-border hover:bg-muted bg-transparent font-semibold text-sm sm:text-base md:text-base w-full sm:w-auto"
            >
              Clientes satisfeitos
            </Button>
          </div>
        </div>
      </section>

      <ReviewsPopup isOpen={isReviewsOpen} onClose={() => setIsReviewsOpen(false)} />
      <ResultsPopup isOpen={isResultsOpen} onClose={() => setIsResultsOpen(false)} />
    </>
  )
}
