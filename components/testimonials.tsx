"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Dubois",
    role: "CEO, TechStart",
    avatar: "/placeholder-me8df.png",
    content:
      "Alex a transformé notre vision en une plateforme exceptionnelle. Son expertise technique et sa compréhension des enjeux business sont remarquables. Un vrai partenaire de confiance !",
    rating: 5,
  },
  {
    id: 2,
    name: "Mohamed Traore",
    role: "Fondateur, EcoSolutions",
    avatar: "/african-businessman-founder-professional.png",
    content:
      "Collaboration fantastique avec Alex ! Il a su créer une expérience utilisateur intuitive tout en respectant nos contraintes techniques. Résultat : +200% de conversions en 3 mois.",
    rating: 5,
  },
  {
    id: 3,
    name: "Lisa Chen",
    role: "Product Manager, InnovateLab",
    avatar: "/asian-woman-product-manager.png",
    content:
      "Alex combine parfaitement créativité et rigueur technique. Son approche centrée utilisateur et sa réactivité font de lui un freelance d'exception. Je le recommande vivement !",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-6 bg-slate-800/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-playfair mb-4">Témoignages Clients</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            La satisfaction de mes clients est ma priorité. Découvrez leurs retours sur nos collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="bg-slate-900/50 border-slate-700 hover:border-amber-500/50 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed italic">"{testimonial.content}"</p>

                <div className="flex items-center">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-amber-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
