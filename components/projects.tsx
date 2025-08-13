"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "EcoMarket - Plateforme E-commerce Durable",
    description:
      "Marketplace dédiée aux produits éco-responsables avec système de paiement intégré, gestion des stocks en temps réel et interface d'administration complète.",
    image: "/modern-eco-ecommerce.png",
    technologies: ["Next.js", "TypeScript", "Stripe", "MongoDB", "Tailwind CSS"],
    challenge: "Optimisation des performances pour 10k+ produits",
    result: "+150% de conversions, temps de chargement < 2s",
    liveUrl: "https://ecomarket-demo.vercel.app",
    githubUrl: "https://github.com/alexmartin/ecomarket",
  },
  {
    id: 2,
    title: "AfriLearn - Plateforme Éducative",
    description:
      "Application d'apprentissage en ligne pour l'éducation africaine avec cours interactifs, système de quiz gamifié et suivi de progression personnalisé.",
    image: "/african-students-online-learning.png",
    technologies: ["React", "Node.js", "PostgreSQL", "Socket.io", "AWS"],
    challenge: "Support de 5000+ utilisateurs simultanés",
    result: "95% de satisfaction utilisateur, 0 downtime",
    liveUrl: "https://afrilearn-demo.vercel.app",
    githubUrl: "https://github.com/alexmartin/afrilearn",
  },
  {
    id: 3,
    title: "FinTech Dashboard - Gestion Financière",
    description:
      "Interface d'administration pour une fintech avec analytics en temps réel, gestion des transactions et système de reporting avancé.",
    image: "/fintech-dashboard-analytics.png",
    technologies: ["Next.js", "Chart.js", "Redis", "Express", "Docker"],
    challenge: "Visualisation de millions de transactions",
    result: "Réduction de 60% du temps de traitement",
    liveUrl: "https://fintech-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/alexmartin/fintech-dashboard",
  },
  {
    id: 4,
    title: "Creative Agency - Site Vitrine",
    description:
      "Site web moderne pour une agence créative avec animations 3D, portfolio interactif et système de contact optimisé pour la conversion.",
    image: "/creative-agency-portfolio.png",
    technologies: ["Next.js", "Three.js", "Framer Motion", "Sanity CMS"],
    challenge: "Animations fluides sur tous les appareils",
    result: "+200% d'engagement, 85% de taux de conversion",
    liveUrl: "https://creative-agency-demo.vercel.app",
    githubUrl: "https://github.com/alexmartin/creative-agency",
  },
]

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-playfair mb-4">Mes Projets</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Une sélection de projets qui démontrent mon expertise technique et ma capacité à créer des solutions
            digitales impactantes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 font-playfair">{project.title}</h3>

                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedProject === project.id && (
                    <div className="space-y-4 border-t border-slate-700 pt-4 animate-fade-in">
                      <div>
                        <h4 className="text-amber-400 font-semibold mb-1">Défi technique :</h4>
                        <p className="text-gray-300 text-sm">{project.challenge}</p>
                      </div>

                      <div>
                        <h4 className="text-amber-400 font-semibold mb-1">Résultats :</h4>
                        <p className="text-gray-300 text-sm">{project.result}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-4">
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-black" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Voir le site
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-gray-300 hover:bg-slate-700 bg-transparent"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">Besoin d'un expert freelance pour booster votre projet digital ?</p>
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-black font-semibold"
            onClick={() => {
              const element = document.getElementById("contact")
              if (element) element.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Contactez Alex Martin aujourd'hui !
          </Button>
        </div>
      </div>
    </section>
  )
}
