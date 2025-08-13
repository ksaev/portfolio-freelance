"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white font-playfair mb-4">Alex Martin</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Développeur freelance africain passionné par la création d'expériences digitales exceptionnelles.
              Transformons ensemble vos idées en réalité.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/alexmartin"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="GitHub d'Alex Martin"
              >
                <Github className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://linkedin.com/in/alexmartin"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="LinkedIn d'Alex Martin"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="mailto:alex@alexmartin.dev"
                className="w-10 h-10 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors"
                aria-label="Email d'Alex Martin"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Compétences
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Projets
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Développement Web</li>
              <li>Design UI/UX</li>
              <li>Applications React</li>
              <li>Consulting Tech</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">© {currentYear} Alex Martin. Tous droits réservés.</p>
             <p className="text-gray-300 text-sm flex items-center">
              Fait avec  <Heart className="w-4 h-4 text-red-400 mx-1" /> par  
              <a href="http://www.artivisio.com" target="_blank" rel="noopener noreferrer">  
              <span className="text-amber-400 font-bold mx-1"> Artivisio</span> 
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
