'use client'

import { useState, useEffect } from 'react'
import { Leaf, Zap } from 'lucide-react'

export default function EcoControlHeader() {
  const [impactLevel, setImpactLevel] = useState<'eco' | 'standard'>('eco')

  useEffect(() => {
    // Apply mode to body element
    const body = document.body
    body.classList.remove('eco-mode', 'standard-mode')
    body.classList.add(`${impactLevel}-mode`)
  }, [impactLevel])

  const toggleMode = () => {
    setImpactLevel(prev => prev === 'eco' ? 'standard' : 'eco')
  }

  return (
    <header className="w-full border-b border-gray-800 bg-dark-bg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-medical-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Numih France</h1>
              <p className="text-sm text-gray-400">Patient Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Impact Level:</span>
              <button
                onClick={toggleMode}
                className={`
                  relative flex items-center gap-2 px-4 py-2 rounded-lg font-medium
                  ${impactLevel === 'eco' 
                    ? 'bg-eco-green text-white' 
                    : 'bg-medical-blue text-white'
                  }
                `}
                aria-label={`Switch to ${impactLevel === 'eco' ? 'standard' : 'eco'} mode`}
              >
                {impactLevel === 'eco' ? (
                  <>
                    <Leaf className="w-4 h-4" />
                    <span>Eco (Level 2)</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Standard (Level 1)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

