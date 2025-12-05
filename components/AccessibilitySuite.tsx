'use client'

import { useState, useEffect } from 'react'
import { Type, Eye, X, Sparkles } from 'lucide-react'

export default function AccessibilitySuite() {
  const [isOpen, setIsOpen] = useState(false)
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal')
  const [dyslexicFont, setDyslexicFont] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [essentialMode, setEssentialMode] = useState(false)

  useEffect(() => {
    const body = document.body
    // Remove all font size classes
    body.classList.remove('font-size-large', 'font-size-xlarge')
    // Apply current font size
    if (fontSize === 'large') {
      body.classList.add('font-size-large')
    } else if (fontSize === 'xlarge') {
      body.classList.add('font-size-xlarge')
    }

    // Toggle dyslexic font
    if (dyslexicFont) {
      body.classList.add('dyslexic-font')
    } else {
      body.classList.remove('dyslexic-font')
    }

    // Toggle high contrast
    if (highContrast) {
      body.classList.add('high-contrast')
    } else {
      body.classList.remove('high-contrast')
    }

    // Toggle essential mode
    if (essentialMode) {
      body.classList.add('essential-mode')
    } else {
      body.classList.remove('essential-mode')
    }
  }, [fontSize, dyslexicFont, highContrast, essentialMode])

  // Keyboard navigation: ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen(!isOpen)
          }
        }}
        className="fixed bottom-4 left-4 z-50 w-14 h-14 rounded-full bg-medical-blue text-white shadow-lg flex items-center justify-center hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-medical-blue focus:ring-offset-2 focus:ring-offset-dark-bg transition-colors"
        aria-label="Ouvrir les options d'accessibilité"
        aria-expanded={isOpen}
        aria-controls="accessibility-panel"
      >
        <Eye className="w-6 h-6" aria-hidden="true" />
      </button>

      {isOpen && (
        <div 
          id="accessibility-panel"
          className="fixed bottom-20 left-4 z-50 bg-dark-bg border border-gray-700 rounded-lg p-4 shadow-xl w-72"
          role="dialog"
          aria-labelledby="accessibility-title"
          aria-modal="true"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 id="accessibility-title" className="text-lg font-bold text-white">Accessibilité</h3>
            <button
              onClick={() => setIsOpen(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsOpen(false)
                }
              }}
              className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-medical-blue rounded"
              aria-label="Fermer les options d'accessibilité"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Font Size */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Type className="w-4 h-4 inline mr-2" />
                Taille de police
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFontSize('normal')}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    fontSize === 'normal'
                      ? 'bg-medical-blue text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize('large')}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    fontSize === 'large'
                      ? 'bg-medical-blue text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  A+
                </button>
                <button
                  onClick={() => setFontSize('xlarge')}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    fontSize === 'xlarge'
                      ? 'bg-medical-blue text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  A++
                </button>
              </div>
            </div>

            {/* Dyslexic Font */}
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dyslexicFont}
                  onChange={(e) => setDyslexicFont(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-medical-blue focus:ring-2 focus:ring-medical-blue"
                />
                <span className="text-sm text-gray-300">Police dyslexique</span>
              </label>
            </div>

            {/* High Contrast */}
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-medical-blue focus:ring-2 focus:ring-medical-blue"
                  aria-label="Activer le contraste élevé"
                />
                <span className="text-sm text-gray-300">Contraste élevé</span>
              </label>
            </div>

            {/* Essential Mode - Interface ultra-simplifiée */}
            <div className="pt-2 border-t border-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={essentialMode}
                  onChange={(e) => setEssentialMode(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-medical-blue focus:ring-2 focus:ring-medical-blue"
                  aria-label="Activer le mode Essentiel - Interface ultra-simplifiée pour les personnes âgées"
                />
                <Sparkles className="w-4 h-4 text-medical-blue" aria-hidden="true" />
                <span className="text-sm text-gray-300 font-medium">Mode "Essentiel"</span>
              </label>
              <p className="text-xs text-gray-500 mt-1 ml-6">
                Interface ultra-simplifiée pour les personnes âgées ou peu à l'aise avec l'informatique
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

