"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import { useState } from "react"

export default function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="px-4 py-10 md:py-14 lg:py-16 bg-gradient-to-r from-accent/10 to-accent/5 border-y border-accent/20">
      <div className="max-w-2xl mx-auto text-center space-y-5 md:space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-accent/20 rounded-full">
          <Mail className="w-6 h-6 md:w-7 md:h-7 text-accent" />
        </div>

        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">Receba Nossas Novidades</h2>

        <p className="text-sm md:text-base text-muted-foreground px-4">
          Dicas de skincare, promoções exclusivas e novos produtos direto para você
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto px-4">
          <input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-5 py-3 text-sm md:text-base bg-background border border-border rounded-full text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <Button
            type="submit"
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-sm md:text-base rounded-full whitespace-nowrap font-semibold"
          >
            {submitted ? "✓ Inscrito!" : "Inscrever"}
          </Button>
        </form>

        <p className="text-xs md:text-sm text-muted-foreground">Sem spam, apenas as melhores ofertas.</p>
      </div>
    </section>
  )
}
