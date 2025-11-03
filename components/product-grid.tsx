"use client"

import { useState } from "react"
import { Heart, Flame, Truck } from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  rating: number
  sold: number
  discount: number
  freeShipping: boolean
  lowStock?: boolean
}

const products: Product[] = [
  {
    id: "1",
    name: "Guasha Facial", // Simplificado de "Guasha Facial Cor Verde"
    price: 12.92,
    originalPrice: 18.0,
    image: "/guasha-facial-verde-kit.png",
    rating: 4.7, // Alterado de 4.8 para 4.7 para corresponder à média real dos reviews
    sold: 2608,
    discount: 28,
    freeShipping: true,
    lowStock: true,
  },
  {
    id: "2",
    name: "Guasha Aço Inoxidável", // Simplificado de "Guasha Tool De Aço Inoxidável"
    price: 18.9,
    originalPrice: 27.0,
    image: "/guasha-aco-inoxidavel.png",
    rating: 4.7, // Alterado de 4.9 para 4.7 para corresponder à média real dos 29 reviews
    sold: 1950,
    discount: 30,
    freeShipping: true,
    lowStock: true,
  },
  {
    id: "3",
    name: "Kit 2 Rolos Faciais De Gelo",
    price: 9.95,
    originalPrice: 15.0,
    image: "/kit-rolos-faciais-gelo.png",
    rating: 4.7,
    sold: 3420,
    discount: 34,
    freeShipping: true,
  },
  {
    id: "4",
    name: "Kit Raspador De Língua Inox",
    price: 14.9,
    originalPrice: 20.0,
    image: "/kit-raspador-lingua-inox.png",
    rating: 5.0, // Alterado de 4.8 para 5.0 para corresponder à média real dos 2 reviews
    sold: 1887,
    discount: 26,
    freeShipping: false,
  },
  {
    id: "5",
    name: "Máscara Facial Kiss Detoxificante 20ml",
    price: 9.91,
    originalPrice: 15.0,
    image: "/mascara-kiss-detoxificante-nova.png",
    rating: 4.7, // Alterado de 4.9 para 4.7 para corresponder à média real dos 3 reviews
    sold: 2150,
    discount: 34,
    freeShipping: true,
  },
  {
    id: "6",
    name: "Faixa Modeladora Efeito Lifting",
    price: 32.93,
    originalPrice: 36.2,
    image: "/faixa-modeladora-lifting.png",
    rating: 5.0, // Alterado de 4.9 para 5.0 para corresponder à média real dos 3 reviews
    sold: 4200,
    discount: 9,
    freeShipping: true,
  },
]

function calculateRatingBySales(sold: number): number {
  if (sold > 3500) return 4.9
  if (sold > 2500) return 4.8
  if (sold > 2000) return 4.7
  if (sold > 1500) return 4.6
  return 4.5
}

export default function ProductGrid() {
  const [liked, setLiked] = useState<Set<string>>(new Set())

  const toggleLike = (id: string) => {
    const newLiked = new Set(liked)
    if (newLiked.has(id)) {
      newLiked.delete(id)
    } else {
      newLiked.add(id)
    }
    setLiked(newLiked)
  }

  const calculateReviewCount = (sold: number): number => {
    // Aproximadamente 15-25% dos compradores deixam avaliações
    return Math.floor(sold * 0.2)
  }

  return (
    <section className="px-4 py-6 md:py-8 lg:py-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-5 md:mb-8 text-foreground">
          Produtos que tão bombando
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {products.map((product) => (
            <Link href={`/produto/${product.id}`} key={product.id} className="flex flex-col">
              <div className="relative mb-3 bg-white rounded-2xl overflow-hidden aspect-square group">
                <img
                  src={product.image || "/placeholder.svg?height=300&width=300"}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />

                {product.lowStock && (
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-md shadow-md">
                    <Flame className="w-3 h-3" />
                    <span>ESGOTANDO</span>
                  </div>
                )}

                <button
                  onClick={(e) => {
                    e.preventDefault()
                    toggleLike(product.id)
                  }}
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-sm"
                  aria-label="Favoritar"
                >
                  <Heart
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                      liked.has(product.id) ? "fill-red-500 text-red-500" : "text-gray-400"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-start gap-1.5 mb-2">
                <h3 className="text-xs sm:text-sm font-medium text-foreground line-clamp-2 leading-4">
                  {product.name}
                </h3>
              </div>

              <div className="mb-1.5 flex items-baseline gap-1.5">
                <span className="text-sm sm:text-base md:text-lg font-bold text-red-500">
                  R$ {product.price.toFixed(2)}
                </span>
                <span className="text-xs text-gray-400 line-through">R$ {product.originalPrice.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                <span className="inline-block px-1.5 py-0.5 bg-red-500 text-white text-xs font-bold rounded-sm">
                  {product.discount}% OFF
                </span>
                {product.freeShipping && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600">
                    <Truck className="w-3 h-3" />
                    Frete grátis
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-xs">
                <span className="text-yellow-400">⭐</span>
                <span className="font-medium text-gray-700">{product.rating.toFixed(1)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
