"use client"

import type React from "react"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  ChevronRight,
  Truck,
  Shield,
  RotateCcw,
  Plus,
  Minus,
  ThumbsUp,
  Package,
  Award,
  Clock,
} from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  images: string[]
  rating: number
  sold: number
  discount: number
  freeShipping: boolean
  lowStock?: boolean
  description: string
  features: string[]
  colorVariants?: {
    name: string
    image: string
    images: string[]
  }[]
}

interface Review {
  id: string
  userName: string
  rating: number
  date: string
  comment: string
  images?: string[]
  verified: boolean
  purchaseDate?: string
  deliveryDate?: string
  resultPhotos?: {
    before: string
    after: string
    label?: string
  }
}

const productsData: Record<string, Product> = {
  "1": {
    id: "1",
    name: "Guasha Facial Cor Verde",
    price: 12.92,
    originalPrice: 18.0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M0bWUpYKkIPFopwLrOpDX4wglqZtic.png",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M0bWUpYKkIPFopwLrOpDX4wglqZtic.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fUWZfBIXIpg0EYRoiIYj3DGF5gCyP2.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AlM2mc8iAZjmuHRYioilYPnHLJJwne.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4oagXLcfWJynV5YImCCWfCVufhwSJM.png",
    ],
    rating: 4.7, // Alterado de 4.8 para 4.7 para corresponder à média real dos 27 reviews
    sold: 2608,
    discount: 28,
    freeShipping: true,
    lowStock: true, // Mantém badge ESGOTANDO
    description:
      "Kit completo de Guasha facial em pedra natural verde jade. Inclui roller facial e pedra guasha para massagem facial, drenagem linfática e redução de inchaço.",
    features: [
      "Pedra natural de jade verde",
      "Promove drenagem linfática",
      "Reduz inchaço e olheiras",
      "Melhora circulação sanguínea",
      "Relaxa músculos faciais",
      "Fácil de limpar e higienizar",
    ],
    colorVariants: [
      {
        name: "Verde",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M0bWUpYKkIPFopwLrOpDX4wglqZtic.png",
        images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M0bWUpYKkIPFopwLrOpDX4wglqZtic.png"],
      },
      {
        name: "Preto",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UbnsQNgjhbyHb3yw6lQS5n8np53zD0.png",
        images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UbnsQNgjhbyHb3yw6lQS5n8np53zD0.png"],
      },
      {
        name: "Bege",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-93dMDLMmIw1usspMhvzuw9mt3DlPCo.png",
        images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-93dMDLMmIw1usspMhvzuw9mt3DlPCo.png"],
      },
      {
        name: "Verde Claro",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xhkpP7Y8ZfJF41F5GfwJiIbwA8yeFP.png",
        images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xhkpP7Y8ZfJF41F5GfwJiIbwA8yeFP.png"],
      },
    ],
  },
  "2": {
    id: "2",
    name: "Guasha Tool De Aço Inoxidável",
    price: 18.9,
    originalPrice: 27.0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZT6KBaAg3DCctliZHcgUcqKlKODZ7D.png",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZT6KBaAg3DCctliZHcgUcqKlKODZ7D.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ckmpPF2UADRC9gMKvfdQDQB6p5tEyE.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SVzCrlpxnrzRH55iLHp60Mehk5RWXg.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-x1HKVPiGyGOkJUyPyB4JSKs4tg6jIj.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SqKrlVf16YAbEO0DC7stOfkFW4CDYp.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iCVwBb08xvc2i7JMsxoNgaJRIOl9yl.png",
    ],
    rating: 4.7,
    sold: 1950,
    discount: 30,
    freeShipping: true,
    lowStock: true, // Adiciona badge ESGOTANDO
    description:
      "Guasha de aço inoxidável premium com acabamento espelhado. Ideal para massagem facial, contorno e lifting natural.",
    features: [
      "Aço inoxidável cirúrgico",
      "Efeito refrescante natural",
      "Durável e higiênico",
      "Design ergonômico",
      "Fácil limpeza",
      "Não oxida",
    ],
  },
  "3": {
    id: "3",
    name: "Kit 2 Rolos Faciais De Gelo",
    price: 9.95,
    originalPrice: 15.0,
    image: "/kit-rolos-faciais-gelo.png",
    images: ["/kit-rolos-faciais-gelo.png", "/kit-rolos-faciais-gelo.png"],
    rating: 4.7,
    sold: 3420,
    discount: 34,
    freeShipping: true,
    description:
      "Kit com 2 rolos faciais de gelo reutilizáveis. Perfeito para reduzir inchaço, fechar poros e refrescar a pele.",
    features: [
      "2 rolos em cores diferentes",
      "Reutilizável infinitas vezes",
      "Reduz inchaço instantaneamente",
      "Fecha poros dilatados",
      "Alivia dores de cabeça",
      "Fácil de usar e armazenar",
    ],
  },
  "4": {
    id: "4",
    name: "Kit Raspador De Língua Inox",
    price: 14.9,
    originalPrice: 20.0,
    image: "/kit-raspador-lingua-inox.png",
    images: ["/kit-raspador-lingua-inox.png", "/kit-raspador-lingua-inox.png"],
    rating: 5.0,
    sold: 1887,
    discount: 26,
    freeShipping: false,
    description:
      "Kit completo de raspadores de língua em aço inoxidável. Inclui diferentes formatos para limpeza profunda e higiene bucal.",
    features: [
      "4 peças diferentes",
      "Aço inoxidável premium",
      "Remove bactérias e resíduos",
      "Melhora hálito",
      "Estojo para transporte",
      "Durável e higiênico",
    ],
  },
  "5": {
    id: "5",
    name: "Máscara Facial Kiss Detoxificante 20ml",
    price: 9.91,
    originalPrice: 15.0,
    image: "/mascara-kiss-detoxificante-nova.png",
    images: ["/mascara-kiss-detoxificante-nova.png", "/mascara-kiss-detoxificante-nova.png"],
    rating: 4.7,
    sold: 2150,
    discount: 34,
    freeShipping: true,
    description:
      "Máscara facial de algodão com Tea Tree (Melaleuca). Detoxifica, purifica e revitaliza a pele em 15 minutos.",
    features: [
      "Com Tea Tree natural",
      "Dermatologicamente testada",
      "Livre de parabenos",
      "Sem corantes artificiais",
      "Fabricada na Coreia do Sul",
      "Resultados em 15 minutos",
    ],
  },
  "6": {
    id: "6",
    name: "Faixa Modeladora Efeito Lifting",
    price: 32.93,
    originalPrice: 36.2,
    image: "/faixa-modeladora-lifting.png",
    images: ["/faixa-modeladora-lifting.png", "/faixa-modeladora-lifting.png"],
    rating: 5.0,
    sold: 4200,
    discount: 9,
    freeShipping: true,
    description:
      "Faixa modeladora facial com efeito lifting instantâneo. Reduz papada, define contorno facial e promove firmeza da pele.",
    features: [
      "Efeito lifting imediato",
      "Material elástico confortável",
      "Ajustável a todos os rostos",
      "Reutilizável",
      "Reduz papada",
      "Define contorno facial",
    ],
  },
  "7": {
    id: "7",
    name: "Sérum Vitamina C Clareador 30ml",
    price: 24.9,
    originalPrice: 39.9,
    image: "/serum-vitamina-c.jpg",
    images: ["/serum-vitamina-c.jpg"],
    rating: 4.8,
    sold: 3850,
    discount: 38,
    freeShipping: true,
    lowStock: true,
    description:
      "Sérum facial concentrado com Vitamina C pura. Clareia manchas, uniformiza o tom da pele e proporciona luminosidade intensa.",
    features: [
      "Vitamina C pura 20%",
      "Clareador de manchas",
      "Antioxidante potente",
      "Estimula colágeno",
      "Textura leve e rápida absorção",
      "Resultados em 15 dias",
    ],
  },
  "8": {
    id: "8",
    name: "Ácido Hialurônico Hidratante 50ml",
    price: 29.9,
    originalPrice: 49.9,
    image: "/acido-hialuronico.jpg",
    images: ["/acido-hialuronico.jpg"],
    rating: 4.9,
    sold: 4200,
    discount: 40,
    freeShipping: true,
    description:
      "Sérum de ácido hialurônico de alto peso molecular. Hidratação profunda, preenchimento de linhas finas e efeito plumping instantâneo.",
    features: [
      "Ácido hialurônico puro",
      "Hidratação profunda 72h",
      "Efeito preenchedor",
      "Reduz linhas de expressão",
      "Pele mais firme e elástica",
      "Livre de fragrâncias",
    ],
  },
  "9": {
    id: "9",
    name: "Retinol Anti-Idade 0.5% 30ml",
    price: 34.9,
    originalPrice: 59.9,
    image: "/retinol-anti-idade.jpg",
    images: ["/retinol-anti-idade.jpg"],
    rating: 4.7,
    sold: 2950,
    discount: 42,
    freeShipping: true,
    lowStock: true,
    description:
      "Sérum noturno com Retinol 0.5% encapsulado. Reduz rugas, linhas de expressão e melhora textura da pele com tecnologia time-release.",
    features: [
      "Retinol 0.5% encapsulado",
      "Reduz rugas profundas",
      "Renova células da pele",
      "Melhora textura e firmeza",
      "Tecnologia time-release",
      "Uso noturno",
    ],
  },
  "10": {
    id: "10",
    name: "Esfoliante Facial Enzimático 100g",
    price: 19.9,
    originalPrice: 32.9,
    image: "/esfoliante-facial.jpg",
    images: ["/esfoliante-facial.jpg"],
    rating: 4.8,
    sold: 3100,
    discount: 39,
    freeShipping: true,
    description:
      "Esfoliante facial suave com enzimas de mamão e abacaxi. Remove células mortas, desobstrui poros e revela pele mais luminosa.",
    features: [
      "Enzimas naturais de frutas",
      "Esfoliação suave e eficaz",
      "Remove células mortas",
      "Desobstrui poros",
      "Ilumina a pele",
      "Uso 2-3x por semana",
    ],
  },
  "11": {
    id: "11",
    name: "Tônico Facial Equilibrante 200ml",
    price: 22.9,
    originalPrice: 36.9,
    image: "/tonico-facial.jpg",
    images: ["/tonico-facial.jpg"],
    rating: 4.6,
    sold: 2800,
    discount: 38,
    freeShipping: true,
    description:
      "Tônico facial com niacinamida e ácido salicílico. Equilibra pH, minimiza poros e controla oleosidade sem ressecar.",
    features: [
      "Niacinamida 5%",
      "Ácido salicílico 2%",
      "Equilibra pH da pele",
      "Minimiza poros",
      "Controla oleosidade",
      "Livre de álcool",
    ],
  },
  "12": {
    id: "12",
    name: "Água Micelar Demaquilante 400ml",
    price: 18.9,
    originalPrice: 29.9,
    image: "/agua-micelar.jpg",
    images: ["/agua-micelar.jpg"],
    rating: 4.9,
    sold: 5200,
    discount: 37,
    freeShipping: true,
    description:
      "Água micelar 3 em 1: limpa, demaquila e tonifica. Remove maquiagem à prova d'água sem agredir a pele. Não precisa enxaguar.",
    features: [
      "3 em 1: limpa, demaquila, tonifica",
      "Remove maquiagem à prova d'água",
      "Não precisa enxaguar",
      "Não arde os olhos",
      "Para todos os tipos de pele",
      "Dermatologicamente testado",
    ],
  },
  "13": {
    id: "13",
    name: "Protetor Solar Facial FPS 50+ 50ml",
    price: 27.9,
    originalPrice: 44.9,
    image: "/protetor-solar-facial.jpg",
    images: ["/protetor-solar-facial.jpg"],
    rating: 4.8,
    sold: 4500,
    discount: 38,
    freeShipping: true,
    lowStock: true,
    description:
      "Protetor solar facial FPS 50+ com toque seco. Proteção UVA/UVB, cor universal, controle de oleosidade e acabamento matte.",
    features: [
      "FPS 50+ proteção alta",
      "Toque seco e matte",
      "Cor universal",
      "Controla oleosidade",
      "Resistente à água",
      "Não deixa resíduos brancos",
    ],
  },
  "14": {
    id: "14",
    name: "Creme Hidratante Facial 50g",
    price: 26.9,
    originalPrice: 42.9,
    image: "/creme-hidratante-facial.jpg",
    images: ["/creme-hidratante-facial.jpg"],
    rating: 4.7,
    sold: 3600,
    discount: 37,
    freeShipping: true,
    description:
      "Creme hidratante facial com ácido hialurônico e ceramidas. Hidratação intensa 24h, fortalece barreira cutânea e previne envelhecimento.",
    features: [
      "Ácido hialurônico + ceramidas",
      "Hidratação 24h",
      "Fortalece barreira da pele",
      "Textura leve e sedosa",
      "Absorção rápida",
      "Para todos os tipos de pele",
    ],
  },
  "15": {
    id: "15",
    name: "Máscara de Argila Purificante 100g",
    price: 21.9,
    originalPrice: 34.9,
    image: "/mascara-argila.jpg",
    images: ["/mascara-argila.jpg"],
    rating: 4.8,
    sold: 2900,
    discount: 37,
    freeShipping: true,
    description:
      "Máscara facial de argila verde e carvão ativado. Purifica profundamente, remove impurezas, controla oleosidade e minimiza poros.",
    features: [
      "Argila verde + carvão ativado",
      "Purifica profundamente",
      "Remove cravos e impurezas",
      "Controla oleosidade",
      "Minimiza poros",
      "Uso 1-2x por semana",
    ],
  },
  "16": {
    id: "16",
    name: "Gel de Limpeza Facial 150ml",
    price: 19.9,
    originalPrice: 31.9,
    image: "/gel-limpeza-facial.jpg",
    images: ["/gel-limpeza-facial.jpg"],
    rating: 4.9,
    sold: 4100,
    discount: 38,
    freeShipping: true,
    description:
      "Gel de limpeza facial suave com ácido salicílico. Remove impurezas, controla oleosidade e previne acne sem ressecar.",
    features: [
      "Ácido salicílico 2%",
      "Limpeza profunda",
      "Controla oleosidade",
      "Previne acne",
      "Não resseca",
      "pH balanceado",
    ],
  },
  "17": {
    id: "17",
    name: "Sérum Niacinamida 10% 30ml",
    price: 23.9,
    originalPrice: 38.9,
    image: "/serum-niacinamida.jpg",
    images: ["/serum-niacinamida.jpg"],
    rating: 4.8,
    sold: 3400,
    discount: 39,
    freeShipping: true,
    lowStock: true,
    description:
      "Sérum concentrado com Niacinamida 10% e Zinco. Reduz poros, controla oleosidade, uniformiza tom e melhora textura da pele.",
    features: [
      "Niacinamida 10% + Zinco",
      "Reduz poros dilatados",
      "Controla oleosidade",
      "Uniformiza tom da pele",
      "Melhora textura",
      "Livre de fragrâncias",
    ],
  },
  "18": {
    id: "18",
    name: "Óleo Facial Nutritivo 30ml",
    price: 28.9,
    originalPrice: 46.9,
    image: "/oleo-facial.jpg",
    images: ["/oleo-facial.jpg"],
    rating: 4.7,
    sold: 2600,
    discount: 38,
    freeShipping: true,
    description:
      "Óleo facial blend de óleos naturais: rosa mosqueta, jojoba e vitamina E. Nutre, regenera e proporciona glow natural.",
    features: [
      "Blend de óleos naturais",
      "Rosa mosqueta + jojoba",
      "Vitamina E antioxidante",
      "Regenera a pele",
      "Glow natural",
      "Absorção rápida",
    ],
  },
  "19": {
    id: "19",
    name: "Contorno dos Olhos Anti-Idade 15ml",
    price: 25.9,
    originalPrice: 41.9,
    image: "/contorno-olhos.jpg",
    images: ["/contorno-olhos.jpg"],
    rating: 4.8,
    sold: 3200,
    discount: 38,
    freeShipping: true,
    description:
      "Creme para contorno dos olhos com cafeína e peptídeos. Reduz olheiras, bolsas e linhas de expressão. Efeito lifting instantâneo.",
    features: [
      "Cafeína 5% + peptídeos",
      "Reduz olheiras e bolsas",
      "Diminui linhas de expressão",
      "Efeito lifting",
      "Textura leve",
      "Aplicador roll-on",
    ],
  },
  "20": {
    id: "20",
    name: "Primer Facial Matificante 30ml",
    price: 22.9,
    originalPrice: 36.9,
    image: "/primer-facial.jpg",
    images: ["/primer-facial.jpg"],
    rating: 4.6,
    sold: 2800,
    discount: 38,
    freeShipping: true,
    description:
      "Primer facial matificante com niacinamida. Controla oleosidade, minimiza poros, uniformiza textura e prolonga duração da maquiagem.",
    features: [
      "Efeito matte 12h",
      "Minimiza poros",
      "Controla oleosidade",
      "Uniformiza textura",
      "Base perfeita para maquiagem",
      "Livre de silicones pesados",
    ],
  },
  "21": {
    id: "21",
    name: "Bruma Facial Hidratante 100ml",
    price: 18.9,
    originalPrice: 29.9,
    image: "/bruma-facial.jpg",
    images: ["/bruma-facial.jpg"],
    rating: 4.7,
    sold: 3100,
    discount: 37,
    freeShipping: true,
    description:
      "Bruma facial refrescante com ácido hialurônico e água termal. Hidrata, acalma e fixa maquiagem. Pode ser usada ao longo do dia.",
    features: [
      "Ácido hialurônico + água termal",
      "Hidratação instantânea",
      "Acalma a pele",
      "Fixa maquiagem",
      "Refrescante",
      "Uso ilimitado ao dia",
    ],
  },
  "22": {
    id: "22",
    name: "Patches para Olheiras 60un",
    price: 16.9,
    originalPrice: 26.9,
    image: "/patches-olheiras.jpg",
    images: ["/patches-olheiras.jpg"],
    rating: 4.8,
    sold: 3800,
    discount: 37,
    freeShipping: true,
    lowStock: true,
    description:
      "Patches de hidrogel para área dos olhos com colágeno e ouro 24k. Reduz olheiras, bolsas e linhas em 20 minutos.",
    features: [
      "Colágeno + ouro 24k",
      "Reduz olheiras e bolsas",
      "Hidratação intensa",
      "Efeito refrescante",
      "Resultados em 20min",
      "60 patches (30 pares)",
    ],
  },
  "23": {
    id: "23",
    name: "Esponja Konjac Facial Natural",
    price: 12.9,
    originalPrice: 19.9,
    image: "/esponja-konjac.jpg",
    images: ["/esponja-konjac.jpg"],
    rating: 4.9,
    sold: 4500,
    discount: 35,
    freeShipping: true,
    description:
      "Esponja facial 100% natural de raiz de konjac. Limpeza suave e esfoliação delicada. Ideal para peles sensíveis.",
    features: [
      "100% natural de konjac",
      "Limpeza suave",
      "Esfoliação delicada",
      "Para peles sensíveis",
      "Biodegradável",
      "Dura 2-3 meses",
    ],
  },
  "24": {
    id: "24",
    name: "Sabonete Facial Carvão Ativado 100g",
    price: 15.9,
    originalPrice: 24.9,
    image: "/sabonete-carvao.jpg",
    images: ["/sabonete-carvao.jpg"],
    rating: 4.7,
    sold: 3300,
    discount: 36,
    freeShipping: true,
    description:
      "Sabonete facial em barra com carvão ativado e tea tree. Purifica profundamente, remove impurezas e controla acne.",
    features: [
      "Carvão ativado + tea tree",
      "Purifica profundamente",
      "Remove impurezas",
      "Controla acne",
      "100% vegano",
      "Livre de sulfatos",
    ],
  },
  "25": {
    id: "25",
    name: "Creme Noturno Regenerador 50g",
    price: 31.9,
    originalPrice: 51.9,
    image: "/creme-noturno.jpg",
    images: ["/creme-noturno.jpg"],
    rating: 4.8,
    sold: 2700,
    discount: 39,
    freeShipping: true,
    description:
      "Creme noturno regenerador com retinol e peptídeos. Renova células, reduz rugas e proporciona pele mais firme ao acordar.",
    features: [
      "Retinol + peptídeos",
      "Regeneração noturna",
      "Reduz rugas",
      "Aumenta firmeza",
      "Textura rica e nutritiva",
      "Resultados visíveis em 4 semanas",
    ],
  },
  "26": {
    id: "26",
    name: "Sérum Anti-Acne Ácido Salicílico 30ml",
    price: 24.9,
    originalPrice: 39.9,
    image: "/serum-anti-acne.jpg",
    images: ["/serum-anti-acne.jpg"],
    rating: 4.9,
    sold: 3900,
    discount: 38,
    freeShipping: true,
    lowStock: true,
    description:
      "Sérum anti-acne com ácido salicílico 2% e niacinamida. Combate acne, reduz inflamação, desobstrui poros e previne marcas.",
    features: [
      "Ácido salicílico 2%",
      "Niacinamida 5%",
      "Combate acne ativa",
      "Reduz inflamação",
      "Desobstrui poros",
      "Previne marcas e cicatrizes",
    ],
  },
}

const reviewsData: Record<string, Review[]> = {
  "1": [
    {
      id: "1",
      userName: "Maria S.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "22 de jan",
      deliveryDate: "30 de jan",
      comment: "Produto maravilhoso! Minha pele ficou muito mais firme e o inchaço diminuiu bastante. Super recomendo!",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-izdf5v3P2YJ7Ss4iSoFOMn6qIritiC.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ugxJSvlLmdgofrNkSNx77hVIlZb5LR.png",
      ],
      verified: true,
      resultPhotos: {
        before: "/result-before-1.jpg",
        after: "/result-after-1.jpg",
        label: "Após 2 semanas de uso",
      },
    },
    {
      id: "2",
      userName: "Ana Paula",
      rating: 5,
      date: "Há 4 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "29 de jan",
      comment: "Chegou rápido e bem embalado. A pedra é linda e funciona muito bem. Uso todos os dias!",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iZGqZN3SoUvLnvGnBM3EIrdvidRItV.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Oq3xkrLhNZTadF0dt9Px9sfmbtPGSj.png",
      ],
      verified: true,
    },
    {
      id: "3",
      userName: "Juliana M.",
      rating: 4,
      date: "Há 5 dias",
      purchaseDate: "20 de jan",
      deliveryDate: "28 de jan",
      comment: "Muito bom! Só achei que poderia vir com uma bolsinha para guardar.",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iZGqZN3SoUvLnvGnBM3EIrdvidRItV.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Oq3xkrLhNZTadF0dt9Px9sfmbtPGSj.png",
      ],
      verified: true,
    },
    {
      id: "4",
      userName: "Fernanda L.",
      rating: 5,
      date: "Há 6 dias",
      purchaseDate: "19 de jan",
      deliveryDate: "27 de jan",
      comment: "Excelente qualidade! Notei diferença na minha pele logo na primeira semana de uso.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iRCPziXD2GEdtqFymm1ZyADmtzI3cf.png"],
      verified: true,
      resultPhotos: {
        before: "/result-before-2.jpg",
        after: "/result-after-2.jpg",
        label: "Resultado em 1 semana",
      },
    },
    {
      id: "5",
      userName: "Camila R.",
      rating: 5,
      date: "Há 1 semana",
      purchaseDate: "18 de jan",
      deliveryDate: "26 de jan",
      comment: "Amei demais! Meu rosto desincha rapidinho. Comprei outro de presente pra minha mãe.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M9tJrY48xkQDIVz0LD7ya3GDxxyHw7.png"],
      verified: true,
      resultPhotos: {
        before: "/result-before-3.jpg",
        after: "/result-after-3.jpg",
        label: "Antes e depois - 3 semanas",
      },
    },
    {
      id: "6",
      userName: "Patricia S.",
      rating: 4,
      date: "Há 1 semana",
      purchaseDate: "17 de jan",
      deliveryDate: "25 de jan",
      comment: "Produto bom, mas precisa usar com constância para ver resultados. Vale a pena!",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "7",
      userName: "Beatriz M.",
      rating: 5,
      date: "Há 1 semana",
      purchaseDate: "16 de jan",
      deliveryDate: "24 de jan",
      comment: "Perfeito! A pedra é bem gelada e ajuda muito com o inchaço matinal. Recomendo!",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "8",
      userName: "Roberta K.",
      rating: 5,
      date: "Há 1 semana",
      purchaseDate: "15 de jan",
      deliveryDate: "23 de jan",
      comment: "Melhor compra do ano! Minha pele está muito mais firme e iluminada.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iRCPziXD2GEdtqFymm1ZyADmtzI3cf.png"],
      verified: true,
    },
    {
      id: "9",
      userName: "Amanda P.",
      rating: 4,
      date: "Há 2 semanas",
      purchaseDate: "14 de jan",
      deliveryDate: "22 de jan",
      comment: "Bom produto, chegou bem embalado. Só achei um pouco pequeno.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iZGqZN3SoUvLnvGnBM3EIrdvidRItV.png"],
      verified: true,
    },
    {
      id: "10",
      userName: "Daniela F.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "13 de jan",
      deliveryDate: "21 de jan",
      comment: "Maravilhoso! Uso todos os dias pela manhã e à noite. Minha pele agradece!",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M9tJrY48xkQDIVz0LD7ya3GDxxyHw7.png"],
      verified: true,
    },
    {
      id: "11",
      userName: "Renata B.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "12 de jan",
      deliveryDate: "20 de jan",
      comment: "Produto de ótima qualidade! A pedra é bem pesada e parece ser original.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "12",
      userName: "Mariana T.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "11 de jan",
      deliveryDate: "19 de jan",
      comment: "Simplesmente perfeito! Meu rosto está muito mais definido. Amei!",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iRCPziXD2GEdtqFymm1ZyADmtzI3cf.png"],
      verified: true,
    },
    {
      id: "13",
      userName: "Luciana A.",
      rating: 4,
      date: "Há 2 semanas",
      purchaseDate: "10 de jan",
      deliveryDate: "18 de jan",
      comment: "Bom custo benefício. Funciona bem, mas precisa ter paciência para ver resultados.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iZGqZN3SoUvLnvGnBM3EIrdvidRItV.png"],
      verified: true,
    },
    {
      id: "14",
      userName: "Carla V.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "9 de jan",
      deliveryDate: "17 de jan",
      comment: "Adorei! Uso com meu sérum favorito e os resultados são incríveis.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M9tJrY48xkQDIVz0LD7ya3GDxxyHw7.png"],
      verified: true,
    },
    {
      id: "15",
      userName: "Bruna H.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "8 de jan",
      deliveryDate: "16 de jan",
      comment: "Produto excelente! Chegou antes do prazo e muito bem embalado.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iRCPziXD2GEdtqFymm1ZyADmtzI3cf.png"],
      verified: true,
    },
    {
      id: "16",
      userName: "Tatiana G.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "7 de jan",
      deliveryDate: "15 de jan",
      comment: "Melhor guasha que já tive! A qualidade é superior e o preço justo.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "17",
      userName: "Vanessa C.",
      rating: 4,
      date: "Há 3 semanas",
      purchaseDate: "6 de jan",
      deliveryDate: "14 de jan",
      comment: "Muito bom! Só gostaria que viesse com um manual de uso mais detalhado.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "18",
      userName: "Gabriela N.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "5 de jan",
      deliveryDate: "13 de jan",
      comment: "Produto maravilhoso! Minha esteticista aprovou. Vale cada centavo!",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M9tJrY48xkQDIVz0LD7ya3GDxxyHw7.png"],
      verified: true,
    },
    {
      id: "19",
      userName: "Priscila O.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "4 de jan",
      deliveryDate: "12 de jan",
      comment: "Excelente! Uso há 3 semanas e já vejo diferença na firmeza da pele.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "20",
      userName: "Letícia D.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "3 de jan",
      deliveryDate: "11 de jan",
      comment: "Amei! Produto de qualidade, chegou rápido. Já comprei outro para presente.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M9tJrY48xkQDIVz0LD7ya3GDxxyHw7.png"],
      verified: true,
    },
    {
      id: "21",
      userName: "Aline W.",
      rating: 4,
      date: "Há 3 semanas",
      purchaseDate: "2 de jan",
      deliveryDate: "10 de jan",
      comment: "Bom produto! Funciona bem, mas precisa usar diariamente para manter os resultados.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-owodnQuT4okY93AbJTsoQoYayFHRXL.png"],
      verified: true,
    },
    {
      id: "22",
      userName: "Fernanda C.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "12 de jan",
      deliveryDate: "19 de jan",
      comment: "Produto incrível! O acabamento é impecável e super fácil de limpar. Minha pele está muito mais firme.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tOjZzprqBlUuW1zNCbvhNIsAmNyhGO.png"],
      verified: true,
    },
    {
      id: "23",
      userName: "Mariana T.",
      rating: 4,
      date: "Há 3 semanas",
      purchaseDate: "10 de jan",
      deliveryDate: "17 de jan",
      comment: "Muito bom! O aço inoxidável é bem resistente. Só achei que poderia ser um pouco maior.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EYcFWMwWljdTdp623f2Z6R0XZnkoEk.png"],
      verified: true,
    },
    {
      id: "24",
      userName: "Patricia A.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "9 de jan",
      deliveryDate: "16 de jan",
      comment:
        "Excelente qualidade! O tamanho é perfeito e cabe na palma da mão. Uso diariamente e já vejo resultados.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-asQlIq9FJpd0p1ufroSU0kXdxJkb4m.png"],
      verified: true,
    },
    {
      id: "25",
      userName: "Renata S.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "8 de jan",
      deliveryDate: "15 de jan",
      comment:
        "Adorei! O acabamento espelhado é lindo e funciona muito bem. Uso após meus exercícios e ajuda a relaxar.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qV8HkajgrRhLZdMaxyuvJTyUTLnQ6g.png"],
      verified: true,
    },
    {
      id: "26",
      userName: "Camila M.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "6 de jan",
      deliveryDate: "13 de jan",
      comment:
        "Perfeito! Uso antes de dormir e acordo com o rosto desinchado. O material é de ótima qualidade e não arranha.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SLTzoamdkKNAUgJjG5yx2K4fVIk2iP.png"],
      verified: true,
    },
    {
      id: "27",
      userName: "Daniela F.",
      rating: 4,
      date: "Há 1 mês",
      purchaseDate: "5 de jan",
      deliveryDate: "12 de jan",
      comment: "Produto bom! O acabamento é bonito e funciona bem. Recomendo para quem busca qualidade.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FEuS8uRwokdnLbhT1M68tzajZs6lvV.png"],
      verified: true,
    },
  ],
  "2": [
    {
      id: "1",
      userName: "Carla R.",
      rating: 5,
      date: "Há 4 dias",
      purchaseDate: "19 de jan",
      deliveryDate: "26 de jan",
      comment: "Melhor guasha que já comprei! O aço inoxidável é muito mais higiênico e o efeito gelado é ótimo.",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6UOEwDZhtzEvobK3BZoJA8qfE6bZM8.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sfRuvsY524WPWoCRmfp8ANHJuHCArV.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WWbNSYSycEBhMGsByxUxKX24q7ttK7.png",
      ],
      verified: true,
      resultPhotos: {
        before: "/result-before-4.jpg",
        after: "/result-after-4.jpg",
        label: "Contorno facial definido - 4 semanas",
      },
    },
    {
      id: "2",
      userName: "Beatriz L.",
      rating: 5,
      date: "Há 1 semana",
      purchaseDate: "16 de jan",
      deliveryDate: "23 de jan",
      comment: "Produto de qualidade excelente. O aço inoxidável não deixa mancha e o efeito é perfeito!",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8RXYHfm7lXkcnLafsWn1pfToueSXN0.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fSV8aJizqgwBb4uw4aPwm2HxAdy9ee.png",
      ],
      verified: true,
    },
    {
      id: "3",
      userName: "Juliana P.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "13 de jan",
      deliveryDate: "20 de jan",
      comment:
        "Adorei o acabamento espelhado! A pedra é linda e o efeito refrescante é maravilhoso. Uso todos os dias!",
      images: [
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-60TG5pcXhd0er24WhaiCAmJeT5grqg.png",
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AaDARIJHXdCCpErArvab7YsM2Lz7b4.png",
      ],
      verified: true,
    },
    {
      id: "4",
      userName: "Fernanda C.",
      rating: 5,
      date: "Há 2 semanas",
      purchaseDate: "12 de jan",
      deliveryDate: "19 de jan",
      comment: "Produto incrível! O acabamento é impecável e super fácil de limpar. Minha pele está muito mais firme.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tOjZzprqBlUuW1zNCbvhNIsAmNyhGO.png"],
      verified: true,
    },
    {
      id: "5",
      userName: "Mariana T.",
      rating: 4,
      date: "Há 3 semanas",
      purchaseDate: "10 de jan",
      deliveryDate: "17 de jan",
      comment: "Muito bom! O aço inoxidável é bem resistente. Só achei que poderia ser um pouco maior.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EYcFWMwWljdTdp623f2Z6R0XZnkoEk.png"],
      verified: true,
    },
    {
      id: "6",
      userName: "Patricia A.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "9 de jan",
      deliveryDate: "16 de jan",
      comment:
        "Excelente qualidade! O tamanho é perfeito e cabe na palma da mão. Uso diariamente e já vejo resultados.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-asQlIq9FJpd0p1ufroSU0kXdxJkb4m.png"],
      verified: true,
    },
    {
      id: "7",
      userName: "Renata S.",
      rating: 5,
      date: "Há 3 semanas",
      purchaseDate: "8 de jan",
      deliveryDate: "15 de jan",
      comment:
        "Adorei! O acabamento espelhado é lindo e funciona muito bem. Uso após meus exercícios e ajuda a relaxar.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qV8HkajgrRhLZdMaxyuvJTyUTLnQ6g.png"],
      verified: true,
    },
    {
      id: "8",
      userName: "Camila M.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "6 de jan",
      deliveryDate: "13 de jan",
      comment:
        "Perfeito! Uso antes de dormir e acordo com o rosto desinchado. O material é de ótima qualidade e não arranha.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-SLTzoamdkKNAUgJjG5yx2K4fVIk2iP.png"],
      verified: true,
    },
    {
      id: "9",
      userName: "Daniela F.",
      rating: 4,
      date: "Há 1 mês",
      purchaseDate: "5 de jan",
      deliveryDate: "12 de jan",
      comment: "Produto bom! O acabamento é bonito e funciona bem. Recomendo para quem busca qualidade.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FEuS8uRwokdnLbhT1M68tzajZs6lvV.png"],
      verified: true,
    },
    {
      id: "10",
      userName: "Luciana B.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "4 de jan",
      deliveryDate: "11 de jan",
      comment:
        "Simplesmente perfeito! Muito melhor que as pedras naturais que eu tinha. O aço inoxidável não absorve bactérias e é super fácil de higienizar.",
      verified: true,
    },
    {
      id: "11",
      userName: "Amanda R.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "3 de jan",
      deliveryDate: "10 de jan",
      comment:
        "Comprei para dar de presente para minha mãe e ela amou! Acabei comprando outro para mim. O efeito refrescante é maravilhoso.",
      verified: true,
    },
    {
      id: "12",
      userName: "Roberta M.",
      rating: 4,
      date: "Há 1 mês",
      purchaseDate: "2 de jan",
      deliveryDate: "9 de jan",
      comment:
        "Produto de boa qualidade. O único ponto é que precisa guardar na geladeira para ter o efeito gelado, mas isso não é um problema.",
      verified: true,
    },
    {
      id: "13",
      userName: "Tatiana S.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "1 de jan",
      deliveryDate: "8 de jan",
      comment:
        "Excelente! Uso há um mês e meu rosto está muito mais definido. O contorno facial melhorou bastante. Super recomendo!",
      verified: true,
    },
    {
      id: "14",
      userName: "Vanessa L.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "30 de dez",
      deliveryDate: "6 de jan",
      comment:
        "Melhor compra do ano! O acabamento é impecável e o peso é perfeito. Não é muito pesado nem muito leve. Ideal para massagem facial.",
      verified: true,
    },
    {
      id: "15",
      userName: "Gabriela P.",
      rating: 4,
      date: "Há 1 mês",
      purchaseDate: "29 de dez",
      deliveryDate: "5 de jan",
      comment: "Muito bom! Funciona bem para drenagem linfática. Só gostaria que viesse com uma bolsinha de proteção.",
      verified: false,
    },
    {
      id: "16",
      userName: "Priscila K.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "28 de dez",
      deliveryDate: "4 de jan",
      comment:
        "Produto maravilhoso! Minha esteticista recomendou e não me arrependo. O aço inoxidável é muito superior às pedras naturais.",
      verified: true,
    },
    {
      id: "17",
      userName: "Letícia H.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "27 de dez",
      deliveryDate: "3 de jan",
      comment:
        "Adorei! Uso pela manhã com meu sérum e à noite com óleo facial. Os resultados são incríveis. Minha pele está muito mais firme.",
      verified: true,
    },
    {
      id: "18",
      userName: "Aline G.",
      rating: 3,
      date: "Há 1 mês",
      purchaseDate: "26 de dez",
      deliveryDate: "2 de jan",
      comment:
        "Produto ok. Funciona, mas precisa ter disciplina para usar todos os dias. Não é milagroso, mas ajuda sim na drenagem.",
      verified: true,
    },
    {
      id: "19",
      userName: "Bruna V.",
      rating: 5,
      date: "Há 1 mês",
      purchaseDate: "25 de dez",
      deliveryDate: "1 de jan",
      comment:
        "Perfeito! Chegou super rápido e bem embalado. O produto é exatamente como na foto. Muito satisfeta com a compra!",
      verified: true,
    },
    {
      id: "20",
      userName: "Cristina A.",
      rating: 5,
      date: "Há 6 semanas",
      purchaseDate: "24 de dez",
      deliveryDate: "31 de dez",
      comment:
        "Excelente custo-benefício! Já tinha um de pedra jade, mas esse de aço inoxidável é muito melhor. Não mancha e é super higiênico.",
      verified: true,
    },
    {
      id: "21",
      userName: "Débora N.",
      rating: 4,
      date: "Há 6 semanas",
      purchaseDate: "23 de dez",
      deliveryDate: "30 de dez",
      comment:
        "Bom produto! O acabamento é bonito e funciona bem. Uso diariamente e já percebi diferença no inchaço matinal.",
      verified: false,
    },
    {
      id: "22",
      userName: "Elaine C.",
      rating: 5,
      date: "Há 6 semanas",
      purchaseDate: "22 de dez",
      deliveryDate: "29 de dez",
      comment:
        "Maravilhoso! Comprei depois de ver no TikTok e não me arrependo. O efeito lifting é real. Meu rosto está muito mais definido.",
      verified: true,
    },
    {
      id: "23",
      userName: "Flávia O.",
      rating: 5,
      date: "Há 2 meses",
      purchaseDate: "21 de dez",
      deliveryDate: "28 de dez",
      comment:
        "Produto de altíssima qualidade! O peso é perfeito e o acabamento espelhado é lindo. Uso há 2 meses e os resultados são visíveis.",
      verified: true,
    },
    {
      id: "24",
      userName: "Gisele T.",
      rating: 4,
      date: "Há 2 meses",
      purchaseDate: "20 de dez",
      deliveryDate: "27 de dez",
      comment:
        "Muito bom! Funciona bem para massagem facial. O único ponto negativo é que esquenta rápido na mão, mas nada que atrapalhe.",
      verified: true,
    },
    {
      id: "25",
      userName: "Helena M.",
      rating: 5,
      date: "Há 2 meses",
      purchaseDate: "19 de dez",
      deliveryDate: "26 de dez",
      comment:
        "Simplesmente perfeito! Uso todos os dias pela manhã e à noite. Minha pele está muito mais iluminada e firme. Vale muito a pena!",
      verified: true,
    },
    {
      id: "26",
      userName: "Isabela F.",
      rating: 5,
      date: "Há 2 meses",
      purchaseDate: "18 de dez",
      deliveryDate: "25 de dez",
      comment:
        "Adorei! Chegou como presente de Natal para mim mesma. O produto é lindo e funciona muito bem. Já recomendei para várias amigas.",
      verified: true,
    },
    {
      id: "27",
      userName: "Jéssica R.",
      rating: 3,
      date: "Há 2 meses",
      purchaseDate: "17 de dez",
      deliveryDate: "24 de dez",
      comment:
        "Produto ok. Funciona, mas precisa ter disciplina para usar todos os dias. Não é milagroso, mas ajuda sim na drenagem.",
      verified: false,
    },
    {
      id: "28",
      userName: "Karina S.",
      rating: 5,
      date: "Há 2 meses",
      purchaseDate: "16 de dez",
      deliveryDate: "23 de dez",
      comment:
        "Excelente! Muito melhor que esperava. O aço inoxidável é de ótima qualidade e o design é ergonômico. Perfeito para uso diário!",
      verified: true,
    },
    {
      id: "29",
      userName: "Larissa B.",
      rating: 5,
      date: "Há 3 meses",
      purchaseDate: "15 de dez",
      deliveryDate: "22 de dez",
      comment:
        "Produto maravilhoso! Uso há 3 meses e os resultados são incríveis. Meu rosto está muito mais contornado e a pele mais firme. Recomendo muito!",
      verified: true,
    },
  ],
  "3": [
    {
      id: "1",
      userName: "Fernanda S.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Amei! Uso pela manhã e meu rosto fica desinchado na hora. Perfeito para começar o dia!",
      verified: true,
    },
    {
      id: "2",
      userName: "Patricia M.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Produto incrível! Fecha os poros e deixa a pele linda. Já comprei outro de presente.",
      verified: true,
    },
    {
      id: "3",
      userName: "Roberta K.",
      rating: 4,
      date: "Há 1 semana",
      purchaseDate: "15 de jan",
      deliveryDate: "22 de jan",
      comment: "Muito bom, mas precisa congelar por algumas horas para funcionar bem.",
      verified: true,
    },
  ],
  "4": [
    {
      id: "1",
      userName: "Lucas P.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "20 de jan",
      deliveryDate: "27 de jan",
      comment: "Excelente! Meu hálito melhorou muito e o kit vem muito bem organizado.",
      verified: true,
    },
    {
      id: "2",
      userName: "Ricardo S.",
      rating: 5,
      date: "Há 6 dias",
      purchaseDate: "17 de jan",
      deliveryDate: "24 de jan",
      comment: "Muito bom! Vem com vários modelos e um estojo de proteção. Super recomendo!",
      verified: true,
    },
  ],
  "5": [
    {
      id: "1",
      userName: "Amanda L.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Máscara maravilhosa! Minha pele ficou super macia e limpa. Vou comprar mais!",
      verified: true,
    },
    {
      id: "2",
      userName: "Camila R.",
      rating: 5,
      date: "Há 4 dias",
      purchaseDate: "19 de jan",
      deliveryDate: "26 de jan",
      comment: "Produto original e de qualidade! O efeito detoxificante é realmente bom.",
      verified: true,
    },
    {
      id: "3",
      userName: "Bruna M.",
      rating: 4,
      date: "Há 1 semana",
      purchaseDate: "16 de jan",
      deliveryDate: "23 de jan",
      comment: "Muito boa! Só achei que poderia vir mais unidades no pacote.",
      verified: true,
    },
  ],
  "6": [
    {
      id: "1",
      userName: "Mariana F.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "20 de jan",
      deliveryDate: "27 de jan",
      comment: "Funciona mesmo! Meu rosto ficou mais definido. Uso enquanto assisto TV.",
      verified: true,
    },
    {
      id: "2",
      userName: "Daniela S.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Produto excelente! Confortável e realmente faz efeito. Super recomendo!",
      verified: true,
    },
    {
      id: "3",
      userName: "Renata P.",
      rating: 5,
      date: "Há 1 semana",
      purchaseDate: "16 de jan",
      deliveryDate: "23 de jan",
      comment: "Melhor compra! Minha papada diminuiu bastante. Amei!",
      verified: true,
    },
  ],
  "7": [
    {
      id: "1",
      userName: "Sofia L.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "22 de jan",
      deliveryDate: "29 de jan",
      comment: "Minha pele ficou muito mais luminosa! Adorei o efeito clareador.",
      verified: true,
    },
    {
      id: "2",
      userName: "Mariana C.",
      rating: 4,
      date: "Há 3 dias",
      purchaseDate: "20 de jan",
      deliveryDate: "27 de jan",
      comment: "Bom produto, o cheiro é um pouco forte mas a pele absorve rápido.",
      verified: true,
    },
    {
      id: "3",
      userName: "Juliana S.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Chegou rápido e já noto minha pele mais uniforme. Recomendo!",
      verified: true,
    },
  ],
  "8": [
    {
      id: "1",
      userName: "Beatriz P.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Pele super hidratada e com viço! O efeito preenchedor é visível.",
      verified: true,
    },
    {
      id: "2",
      userName: "Roberta M.",
      rating: 5,
      date: "Há 4 dias",
      purchaseDate: "19 de jan",
      deliveryDate: "26 de jan",
      comment: "Textura leve e absorção imediata. Minha pele nunca esteve tão macia.",
      verified: true,
    },
  ],
  "9": [
    {
      id: "1",
      userName: "Fernanda A.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Comecei a usar e já sinto a pele mais firme. A tecnologia encapsulada é ótima!",
      verified: true,
    },
    {
      id: "2",
      userName: "Patricia G.",
      rating: 4,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Demora um pouco para ver resultados, mas parece funcionar bem. A pele fica mais lisa.",
      verified: true,
    },
  ],
  "10": [
    {
      id: "1",
      userName: "Carla F.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Pele renovada e super macia! O esfoliante é suave e eficaz.",
      verified: true,
    },
    {
      id: "2",
      userName: "Amanda K.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Adorei o efeito iluminador. Remove as células mortas sem agredir a pele.",
      verified: true,
    },
  ],
  "11": [
    {
      id: "1",
      userName: "Camila S.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Equilibra minha pele oleosa perfeitamente. Poros menos visíveis!",
      verified: true,
    },
    {
      id: "2",
      userName: "Renata L.",
      rating: 4,
      date: "Há 4 dias",
      purchaseDate: "20 de jan",
      deliveryDate: "27 de jan",
      comment: "Gostei, mas achei que poderia ter um efeito mais refrescante.",
      verified: true,
    },
  ],
  "12": [
    {
      id: "1",
      userName: "Gabriela R.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Remove até maquiagem à prova d'água! Não irrito meus olhos.",
      verified: true,
    },
    {
      id: "2",
      userName: "Luciana H.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Leve, refrescante e limpa muito bem. Perfeito para o dia a dia.",
      verified: true,
    },
  ],
  "13": [
    {
      id: "1",
      userName: "Tatiana P.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Proteção excelente com toque seco! Não deixa a pele oleosa.",
      verified: true,
    },
    {
      id: "2",
      userName: "Vanessa B.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Cor linda que uniformiza o tom da pele. Recomendo muito!",
      verified: true,
    },
  ],
  "14": [
    {
      id: "1",
      userName: "Priscila C.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Hidratação profunda e pele macia o dia todo. Textura maravilhosa!",
      verified: true,
    },
    {
      id: "2",
      userName: "Letícia F.",
      rating: 4,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Muito bom, mas achei um pouco denso para minha pele mista.",
      verified: true,
    },
  ],
  "15": [
    {
      id: "1",
      userName: "Aline S.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Pele purificada e sem oleosidade. Minha pele ama essa máscara!",
      verified: true,
    },
    {
      id: "2",
      userName: "Bruna R.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Remove os cravinhos e deixa a pele lisinha. Recomendo!",
      verified: true,
    },
  ],
  "16": [
    {
      id: "1",
      userName: "Cristina V.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Limpa profundamente sem ressecar. Perfeito para controlar a oleosidade.",
      verified: true,
    },
    {
      id: "2",
      userName: "Débora N.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Minha pele ficou mais limpa e sem acne. Excelente produto!",
      verified: true,
    },
  ],
  "17": [
    {
      id: "1",
      userName: "Elaine G.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Reduziu muito meus poros e uniformizou o tom da pele. Incrível!",
      verified: true,
    },
    {
      id: "2",
      userName: "Flávia O.",
      rating: 4,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Bom, mas senti um leve formigamento no início. A pele melhorou depois.",
      verified: true,
    },
  ],
  "18": [
    {
      id: "1",
      userName: "Gisele T.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Pele radiante e nutrida! O cheiro é delicioso e a absorção é ótima.",
      verified: true,
    },
    {
      id: "2",
      userName: "Helena M.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Transformou minha pele seca. Parece mais jovem e saudável.",
      verified: true,
    },
  ],
  "19": [
    {
      id: "1",
      userName: "Isabela F.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Adeus olheiras! O efeito lifting é real. O aplicador é um bônus.",
      verified: true,
    },
    {
      id: "2",
      userName: "Jéssica R.",
      rating: 4,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Ajudou com as bolsas, mas as olheiras continuam um pouco visíveis.",
      verified: true,
    },
  ],
  "20": [
    {
      id: "1",
      userName: "Karina S.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Maquiagem dura o dia todo e minha pele fica sequinha. Perfeito!",
      verified: true,
    },
    {
      id: "2",
      userName: "Larissa B.",
      rating: 4,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Minimiza os poros bem, mas o efeito matte não dura tanto quanto prometido.",
      verified: true,
    },
  ],
  "21": [
    {
      id: "1",
      userName: "Ana P.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Super refrescante e hidrata na hora. Uso para fixar a maquiagem também.",
      verified: true,
    },
    {
      id: "2",
      userName: "Mariana D.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Amo usar ao longo do dia para revitalizar a pele. Cheirinho bom!",
      verified: true,
    },
  ],
  "22": [
    {
      id: "1",
      userName: "Sofia L.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Resultados incríveis em 20 minutos! Olheiras bem mais claras.",
      verified: true,
    },
    {
      id: "2",
      userName: "Fernanda G.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Muito confortável e o efeito é maravilhoso. Recomendo demais!",
      verified: true,
    },
  ],
  "23": [
    {
      id: "1",
      userName: "Beatriz M.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Limpeza suave e eficaz. Minha pele sensível adorou!",
      verified: true,
    },
    {
      id: "2",
      userName: "Roberta S.",
      rating: 5,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Biodegradável e dura bastante. Uma ótima alternativa natural.",
      verified: true,
    },
  ],
  "24": [
    {
      id: "1",
      userName: "Carla T.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Minha pele ficou livre de cravos e mais limpa. O cheiro de tea tree é revigorante.",
      verified: true,
    },
    {
      id: "2",
      userName: "Amanda V.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Vegano e eficaz! Controla a oleosidade e previne acne.",
      verified: true,
    },
  ],
  "25": [
    {
      id: "1",
      userName: "Camila O.",
      rating: 5,
      date: "Há 1 dia",
      purchaseDate: "23 de jan",
      deliveryDate: "30 de jan",
      comment: "Acordo com a pele visivelmente mais firme e jovem. O retinol faz a diferença!",
      verified: true,
    },
    {
      id: "2",
      userName: "Renata A.",
      rating: 4,
      date: "Há 3 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Textura rica, mas absorve bem. Os resultados são progressivos.",
      verified: true,
    },
  ],
  "26": [
    {
      id: "1",
      userName: "Gabriela M.",
      rating: 5,
      date: "Há 2 dias",
      purchaseDate: "21 de jan",
      deliveryDate: "28 de jan",
      comment: "Combatei minha acne ativa e as marcas estão sumindo. Incrível!",
      verified: true,
    },
    {
      id: "2",
      userName: "Luciana K.",
      rating: 5,
      date: "Há 5 dias",
      purchaseDate: "18 de jan",
      deliveryDate: "25 de jan",
      comment: "Poros desobstruídos e pele mais lisa. Recomendo para quem tem pele oleosa/acneica.",
      verified: true,
    },
  ],
}

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string
  const product = productsData[productId]
  const reviews = reviewsData[productId] || []
  const { addItem } = useCart()

  const [selectedColor, setSelectedColor] = useState(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [liked, setLiked] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [showAllReviews, setShowAllReviews] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Produto não encontrado</p>
      </div>
    )
  }

  const today = new Date()
  const minDeliveryDate = new Date(today)
  minDeliveryDate.setDate(today.getDate() + 4)
  const maxDeliveryDate = new Date(today)
  maxDeliveryDate.setDate(today.getDate() + 8)

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
  }

  const currentImages = product.colorVariants
    ? [product.colorVariants[selectedColor].images[0], ...product.images.slice(1)]
    : product.images

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
      : product.rating.toFixed(1)

  const ratingStats = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.length > 0 ? (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100 : 0,
  }))

  const filteredReviews = selectedRating ? reviews.filter((r) => r.rating === selectedRating) : reviews

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      setCurrentImageIndex((prev) => (prev + 1) % currentImages.length)
    }
    if (touchStart - touchEnd < -75) {
      setCurrentImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length)
    }
  }

  const relatedProducts = Object.values(productsData)
    .filter((p) => p.id !== productId)
    .slice(0, 4)

  const handleBuyNow = () => {
    const selectedColorName = product.colorVariants ? product.colorVariants[selectedColor].name : "Padrão"

    addItem({
      id: `${product.id}-${selectedColor}`,
      name: product.name,
      price: product.price,
      image: currentImages[0],
      color: selectedColorName,
      quantity: quantity,
    })

    router.push("/checkout")
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button onClick={() => setLiked(!liked)} className="p-2 hover:bg-muted rounded-full transition-colors">
              <Heart className={`w-5 h-5 transition-all ${liked ? "fill-red-500 text-red-500 scale-110" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative bg-white">
        <div
          className="aspect-square max-w-2xl mx-auto"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={currentImages[currentImageIndex] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-contain p-4 sm:p-8 bg-white transition-opacity duration-300"
            loading="eager"
          />
        </div>

        <div className="flex justify-center gap-2 px-4 pb-4 bg-white">
          {currentImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg border-2 overflow-hidden transition-all bg-white ${
                index === currentImageIndex ? "border-teal-500 scale-105" : "border-gray-200 opacity-60"
              }`}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`${product.name} ${index + 1}`}
                className="w-full h-full object-contain p-1 bg-white"
              />
            </button>
          ))}
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-1.5">
          {currentImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentImageIndex ? "w-6 bg-foreground" : "w-1.5 bg-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Remove animate-pulse and simplifica badges na página de produto */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.lowStock && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-lg shadow-md">
              <Clock className="w-3.5 h-3.5" />
              ESGOTANDO
            </div>
          )}
          {product.sold > 2000 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-lg shadow-md">
              <Award className="w-3.5 h-3.5" />
              MAIS VENDIDO
            </div>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-6 space-y-6">
        {/* Price Section */}
        <div className="space-y-3">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              R$ {product.price.toFixed(2)}
            </span>
            <span className="text-lg text-gray-400 line-through">R$ {product.originalPrice.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-bold rounded-lg shadow-md">
              {product.discount}% OFF
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-600">
              <Package className="w-4 h-4" />
              {product.sold.toLocaleString("pt-BR")} vendidos
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h1 className="text-2xl font-bold text-foreground leading-tight">{product.name}</h1>

        {/* Color Variant Selector */}
        {product.colorVariants && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700">Cor</h3>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
              {product.colorVariants.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedColor(index)
                    setCurrentImageIndex(0)
                  }}
                  className={`relative flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all flex-shrink-0 ${
                    selectedColor === index
                      ? "border-2 border-teal-500 bg-teal-50 shadow-md scale-105"
                      : "border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-md overflow-hidden bg-white border border-gray-100">
                    <img
                      src={variant.image || "/placeholder.svg"}
                      alt={variant.name}
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <span
                    className={`text-[10px] font-medium text-center leading-tight max-w-[48px] ${
                      selectedColor === index ? "text-teal-700" : "text-gray-600"
                    }`}
                  >
                    {variant.name}
                  </span>
                  {selectedColor === index && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">✓</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Delivery Information */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-5 rounded-2xl border-2 border-emerald-200 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-md">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-emerald-900 text-base mb-1">Entrega Grátis</h3>
              <p className="text-sm text-emerald-700 font-medium">
                Receba entre <span className="font-bold">{formatDate(minDeliveryDate)}</span> e{" "}
                <span className="font-bold">{formatDate(maxDeliveryDate)}</span>
              </p>
              <p className="text-xs text-emerald-600 mt-1">Envio em até 24h após confirmação do pagamento</p>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-4 py-4 border-y border-border">
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            <span className="text-xl font-bold">{averageRating}</span>
          </div>
          <div className="h-5 w-px bg-border" />
          <button className="text-sm text-gray-600 hover:text-foreground font-medium">
            {reviews.length} avaliações
            <ChevronRight className="w-4 h-4 inline ml-1" />
          </button>
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-teal-50 to-teal-100/50 rounded-xl border border-teal-200">
            <div className="p-2 bg-teal-500 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-teal-700 text-sm">Compra 100% protegida</p>
              <p className="text-xs text-teal-600">Garantia de reembolso</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-purple-100/50 rounded-xl border border-purple-200">
            <div className="p-2 bg-purple-500 rounded-lg">
              <RotateCcw className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-black text-sm">Devolução grátis</p>
              <p className="text-xs text-purple-600">Até 7 dias após receber</p>
            </div>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700">Quantidade</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-6 py-3 font-semibold min-w-[60px] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                className="p-3 hover:bg-gray-100 transition-colors"
                disabled={quantity >= 10}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-sm text-gray-500">Máximo 10 unidades</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-bold">Descrição do Produto</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        {/* Features */}
        <div className="space-y-4 bg-gradient-to-br from-gray-50 to-gray-100/50 p-5 rounded-2xl border border-gray-200">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Star className="w-5 h-5 text-teal-600" />
            Características Principais
          </h2>
          <ul className="space-y-3">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
                  ✓
                </span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reviews Section */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Avaliações dos Clientes</h2>
          </div>

          {/* Rating Overview */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-6 rounded-2xl border border-amber-200">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-amber-600">{averageRating}</div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(Number(averageRating)) ? "fill-amber-400 text-amber-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-2">
                {ratingStats.map((stat) => (
                  <button
                    key={stat.rating}
                    onClick={() => setSelectedRating(selectedRating === stat.rating ? null : stat.rating)}
                    className={`w-full flex items-center gap-3 text-sm transition-all ${
                      selectedRating === stat.rating ? "scale-105" : ""
                    }`}
                  >
                    <span className="text-xs font-medium w-8">{stat.rating} ★</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {selectedRating && (
              <button
                onClick={() => setSelectedRating(null)}
                className="mt-4 text-sm text-amber-600 font-medium hover:text-amber-700"
              >
                Limpar filtro
              </button>
            )}
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            {filteredReviews.slice(0, showAllReviews ? filteredReviews.length : 5).map((review) => (
              <div key={review.id} className="p-4 bg-white space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                  <span className="font-semibold">{review.userName}</span>
                  {review.purchaseDate && (
                    <>
                      <span>•</span>
                      <span>Comprou: {review.purchaseDate}</span>
                    </>
                  )}
                  {review.deliveryDate && (
                    <>
                      <span>•</span>
                      <span>Chegou: {review.deliveryDate}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-700 leading-relaxed">{review.comment}</p>

                {review.images && review.images.length > 0 && (
                  <div className="flex gap-2">
                    {review.images.slice(0, 3).map((image, index) => (
                      <div key={index} className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Review ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {review.resultPhotos && (
                  <div className="mt-4 p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                        {review.resultPhotos.label || "Resultado Real"}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <div className="relative rounded-lg overflow-hidden aspect-square bg-white">
                          <img
                            src={review.resultPhotos.before || "/placeholder.svg"}
                            alt="Antes"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                            <span className="text-white text-xs font-semibold">Antes</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="relative rounded-lg overflow-hidden aspect-square bg-white ring-2 ring-green-400">
                          <img
                            src={review.resultPhotos.after || "/placeholder.svg"}
                            alt="Depois"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-600/80 to-transparent p-2">
                            <span className="text-white text-xs font-semibold">Depois ✓</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <button className="flex items-center gap-2 text-xs text-gray-500 hover:text-teal-600 transition-colors">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Útil
                </button>
              </div>
            ))}
          </div>

          {filteredReviews.length > 5 && (
            <button
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="w-full py-3 border-2 border-gray-200 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              {showAllReviews ? "Ver menos avaliações" : "Ver todas as avaliações"}
            </button>
          )}
        </div>

        {/* Related Products */}
        <div className="space-y-4 pt-4">
          <h2 className="text-xl font-bold">Você também pode gostar</h2>
          <div className="grid grid-cols-2 gap-3">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                href={`/produto/${relatedProduct.id}`}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-full aspect-square rounded-lg overflow-hidden mb-3 bg-gray-50">
                  <img
                    src={relatedProduct.image || "/placeholder.svg"}
                    alt={relatedProduct.name}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <h3 className="text-sm font-semibold text-foreground truncate">{relatedProduct.name}</h3>
                <p className="text-xs text-gray-500 truncate">R$ {relatedProduct.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="text-xs text-gray-500 mb-0.5">Preço total</div>
            <div className="text-xl font-bold text-red-500">R$ {(product.price * quantity).toFixed(2)}</div>
          </div>
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-black hover:bg-gray-900 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all active:scale-95 touch-manipulation min-h-[44px]"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  )
}
