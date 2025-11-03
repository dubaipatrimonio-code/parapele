"use client"

import { Facebook, Instagram, MessageCircle } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-2">
            <h3 className="font-bold text-lg">Parapele</h3>
            <p className="text-sm opacity-80">Skincare de qualidade para sua pele</p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Ajuda</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Entrega
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Devoluções
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Informações</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Termos e Condições
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-80">© 2025 Parapele. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-80 transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:opacity-80 transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:opacity-80 transition">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
