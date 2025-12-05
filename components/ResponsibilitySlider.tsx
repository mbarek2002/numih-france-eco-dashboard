'use client'

import { useState, useEffect } from 'react'
import { Zap, Leaf, Minus, Lightbulb } from 'lucide-react'

type ResponsibilityLevel = 'performance' | 'eco' | 'sobriety'

interface LevelInfo {
  name: string
  description: string
  icon: React.ReactNode
  color: string
  bgColor: string
  impact: string
}

export default function ResponsibilitySlider() {
  const [level, setLevel] = useState<ResponsibilityLevel>('eco') // Mode Éco par défaut
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')

  const levels: Record<ResponsibilityLevel, LevelInfo> = {
    performance: {
      name: 'Performance Max',
      description: 'Images HD, animations fluides, expérience premium',
      icon: <Zap className="w-5 h-5" />,
      color: 'text-blue-400',
      bgColor: 'bg-blue-600',
      impact: 'Consommation élevée : ~0.8g CO₂/min, ~3MB/min',
    },
    eco: {
      name: 'Équilibré',
      description: 'Mode sombre optimisé, interface moderne',
      icon: <Leaf className="w-5 h-5" />,
      color: 'text-green-400',
      bgColor: 'bg-green-600',
      impact: 'Consommation modérée : ~0.15g CO₂/min, ~0.5MB/min',
    },
    sobriety: {
      name: 'Sobriété',
      description: 'Texte seul, noir et blanc, minimaliste',
      icon: <Minus className="w-5 h-5" />,
      color: 'text-gray-300',
      bgColor: 'bg-gray-800',
      impact: 'Consommation minimale : ~0.05g CO₂/min, ~0.1MB/min',
    },
  }

  useEffect(() => {
    // Apply mode to body element
    const body = document.body
    body.classList.remove('performance-mode', 'eco-mode', 'sobriety-mode')
    body.classList.add(`${level}-mode`)

    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('responsibility-level', level)
    }

    // Show educational feedback
    if (level === 'sobriety') {
      setFeedbackMessage(
        '🌱 Bravo, grâce à ce choix, vous avez économisé l\'équivalent d\'une ampoule allumée pendant 1h. Les images et animations ont été désactivées pour réduire la consommation.'
      )
      setShowFeedback(true)
      setTimeout(() => setShowFeedback(false), 6000)
      
      // Déclencher un événement pour le calculateur carbone
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('user-action', {
          detail: { type: 'image-hidden', co2: 0 }
        }))
      }
    } else if (level === 'eco') {
      setFeedbackMessage(
        '✅ Bon choix ! Vous réduisez votre empreinte carbone de 80% par rapport au mode Performance.'
      )
      setShowFeedback(true)
      setTimeout(() => setShowFeedback(false), 5000)
    } else {
      setShowFeedback(false)
    }
  }, [level])

  useEffect(() => {
    // Load from localStorage on mount
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('responsibility-level') as ResponsibilityLevel
      if (saved && ['performance', 'eco', 'sobriety'].includes(saved)) {
        setLevel(saved)
      }
    }
  }, [])

  const currentLevel = levels[level]

  return (
    <>
      <header className="w-full border-b border-gray-800 bg-dark-bg" role="banner">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-medical-blue flex items-center justify-center" aria-hidden="true">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Numih France</h1>
                <p className="text-sm text-gray-400">Tableau de bord Patient Éco-Responsable</p>
              </div>
            </div>

            <div className="flex-1 max-w-2xl w-full">
              <label 
                htmlFor="responsibility-slider" 
                className="block text-sm font-medium text-gray-300 mb-2"
                id="slider-label"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Curseur de Responsabilité
                </span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="responsibility-slider"
                  type="range"
                  min="0"
                  max="2"
                  value={level === 'performance' ? 0 : level === 'eco' ? 1 : 2}
                  onChange={(e) => {
                    const value = parseInt(e.target.value)
                    const newLevel: ResponsibilityLevel = 
                      value === 0 ? 'performance' : value === 1 ? 'eco' : 'sobriety'
                    setLevel(newLevel)
                  }}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-medical-blue"
                  aria-labelledby="slider-label"
                  aria-valuetext={currentLevel.name}
                />
                <div className="flex items-center gap-2 min-w-[140px]">
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${currentLevel.bgColor} text-white`}>
                    {currentLevel.icon}
                    <span className="text-sm font-medium">{currentLevel.name}</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-1">{currentLevel.description}</p>
              <p className="text-xs text-eco-green mt-1">{currentLevel.impact}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Feedback Éducatif */}
      {showFeedback && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-eco-green text-white px-6 py-4 rounded-lg shadow-xl max-w-md animate-fade-in"
          role="alert"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{feedbackMessage}</p>
            <button
              onClick={() => setShowFeedback(false)}
              className="ml-auto text-white hover:text-gray-200"
              aria-label="Fermer le message"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  )
}

