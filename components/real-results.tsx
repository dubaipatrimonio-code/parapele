"use client"

import { useState } from "react"
import ResultsPopup from "./results-popup"

export default function RealResults() {
  const [showResults, setShowResults] = useState(false)

  return (
    <>
      <section id="real-results" className="px-4 py-10 md:py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 md:gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-2 text-foreground">
                Gente real, resultados reais
              </h2>
              <p className="text-sm sm:text-base md:text-base text-muted-foreground">
                Olha só o antes e depois de quem já testou
              </p>
            </div>
            <button
              onClick={() => setShowResults(true)}
              className="px-4 md:px-5 py-2 md:py-2.5 bg-foreground text-background rounded-lg font-semibold text-sm md:text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Ver transformações
            </button>
          </div>
        </div>
      </section>

      <ResultsPopup isOpen={showResults} onClose={() => setShowResults(false)} />
    </>
  )
}
