"use client"

import { useEffect, useRef } from "react"

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white font-playfair">À propos de moi</h2>

            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Salut ! Je suis Alex Martin, développeur freelance africain basé à Dakar, avec plus de 6 ans
                d'expérience dans le développement web et le design UI/UX. Ma passion ? Créer des expériences digitales
                qui allient performance technique et esthétique moderne.
              </p>

              <p>
                Spécialisé en React, Next.js et TypeScript, j'accompagne les startups et entreprises dans leur
                transformation digitale. Mon approche centrée utilisateur garantit des solutions accessibles,
                performantes et parfaitement adaptées aux besoins de vos clients.
              </p>

              <p>
                Quand je ne code pas, vous me trouverez en train d'explorer les dernières tendances en design, de
                contribuer à des projets open source, ou de partager mes connaissances avec la communauté tech
                africaine.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["React", "Next.js", "TypeScript", "Node.js", "Figma", "Tailwind CSS"].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="/profile.png"
                alt="Alex Martin au travail"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl opacity-20 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
