"use client"

const videos = [
  {
    id: "1",
    thumbnail: "/rotina-skincare-video.jpg",
    title: "Rotina Completa de Skincare",
    views: "125k visualizações",
  },
  {
    id: "2",
    thumbnail: "/aplicar-corretamente-video.jpg",
    title: "Como Aplicar Corretamente",
    views: "98k visualizações",
  },
  {
    id: "3",
    thumbnail: "/resultados-30-dias-video.jpg",
    title: "Resultados em 30 Dias",
    views: "210k visualizações",
  },
  {
    id: "4",
    thumbnail: "/dicas-especialistas-video.jpg",
    title: "Dicas de Especialistas",
    views: "87k visualizações",
  },
]

export default function BrandVideos() {
  return (
    <section className="px-4 py-12 md:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-foreground">
            Veja como funciona na prática
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
            Transformações reais que você precisa ver
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group relative aspect-[3/4] bg-muted rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              <img
                src={video.thumbnail || "/placeholder.svg"}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Overlay com botão play */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <svg
                    className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-red-500 fill-red-500 ml-1"
                    viewBox="0 0 24 24"
                  >
                    <polygon points="5 3 19 12 5 21" />
                  </svg>
                </div>
              </div>

              {/* Informações do vídeo */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-xs sm:text-sm md:text-base mb-1 line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-white/80 text-xs sm:text-sm">{video.views}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
