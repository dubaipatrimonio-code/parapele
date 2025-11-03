"use client"

import { Star } from "lucide-react"

const testimonials = [
  // Product 1 - Guasha Facial Verde
  {
    product: "Guasha Facial",
    rating: 5,
    content: "Produto maravilhoso! Minha pele ficou muito mais firme e o inchaço diminuiu bastante. Super recomendo!",
    name: "Maria S.",
    role: "Cliente verificado",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png",
  },
  {
    product: "Guasha Facial",
    rating: 5,
    content: "Chegou rápido e bem embalado. A pedra é linda e funciona muito bem. Uso todos os dias!",
    name: "Ana Paula",
    role: "Cliente verificado",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-izdf5v3P2YJ7Ss4iSoFOMn6qIritiC.png",
  },
  // Product 2 - Guasha Aço Inoxidável
  {
    product: "Guasha Aço Inoxidável",
    rating: 5,
    content: "Melhor guasha que já comprei! O aço inoxidável é muito mais higiênico e o efeito gelado é ótimo.",
    name: "Carla R.",
    role: "Cliente verificado",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6UOEwDZhtzEvobK3BZoJA8qfE6bZM8.png",
  },
  {
    product: "Guasha Aço Inoxidável",
    rating: 5,
    content: "Adorei o acabamento espelhado! A pedra é linda e o efeito refrescante é maravilhoso. Uso todos os dias!",
    name: "Juliana P.",
    role: "Cliente verificado",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-60TG5pcXhd0er24WhaiCAmJeT5grqg.png",
  },
  // Product 3 - Kit 2 Rolos Faciais De Gelo
  {
    product: "Kit 2 Rolos Faciais",
    rating: 5,
    content: "Amei! Uso pela manhã e meu rosto fica desinchado na hora. Perfeito!",
    name: "Fernanda S.",
    role: "Cliente verificado",
    image: "/mulher-sorrindo.jpg",
  },
  // Product 4 - Kit Raspador De Língua Inox
  {
    product: "Kit Raspador Inox",
    rating: 5,
    content: "Excelente! Meu hálito melhorou muito. Produto de qualidade superior!",
    name: "Lucas P.",
    role: "Cliente verificado",
    image: "/homem-sorrindo.jpg",
  },
  // Product 5 - Máscara Facial Kiss
  {
    product: "Máscara Kiss Detoxificante",
    rating: 5,
    content: "Máscara maravilhosa! Minha pele ficou super macia e limpa. Vou comprar mais!",
    name: "Amanda L.",
    role: "Cliente verificado",
    image: "/mulher-feliz.jpg",
  },
  // Product 6 - Faixa Modeladora
  {
    product: "Faixa Modeladora Lifting",
    rating: 5,
    content: "Funciona mesmo! Meu rosto ficou mais definido. Uso enquanto assisto TV.",
    name: "Mariana F.",
    role: "Cliente verificado",
    image: "/mulher-radiante.jpg",
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 py-10 md:py-12 lg:py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-10 space-y-2 md:space-y-3">
          <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold text-foreground">O que dizem nossos clientes</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            Confira as experiências reais de quem já transformou sua pele com Parapele
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-5">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-4 md:p-5 bg-background rounded-lg border border-border hover:shadow-md transition-all"
            >
              <div className="mb-3 pb-3 border-b border-border">
                <p className="text-xs md:text-sm font-semibold text-foreground bg-red-50 text-red-600 px-2 py-1 rounded inline-block">
                  {testimonial.product}
                </p>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-sm md:text-base text-foreground mb-5 leading-relaxed">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full bg-muted object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
