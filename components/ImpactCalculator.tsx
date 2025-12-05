'use client'

import { useState, useEffect } from 'react'
import { Info, Leaf, Database } from 'lucide-react'

type Mode = 'performance' | 'eco' | 'sobriety'

export default function ImpactCalculator() {
  const [performanceTime, setPerformanceTime] = useState(0)
  const [ecoTime, setEcoTime] = useState(0)
  const [sobrietyTime, setSobrietyTime] = useState(0)
  const [cachedRequests, setCachedRequests] = useState(0)
  const [showTooltip, setShowTooltip] = useState(false)
  const [actionCO2, setActionCO2] = useState(0) // CO2 des actions utilisateur
  const [recentActions, setRecentActions] = useState<Array<{action: string, co2: number, timestamp: Date}>>([])

  useEffect(() => {
    // Load cached requests count from localStorage
    const cached = localStorage.getItem('cached-requests')
    if (cached) {
      setCachedRequests(parseInt(cached))
    }

    // Écouter les événements d'actions utilisateur
    const handleAction = (event: CustomEvent) => {
      const { type, co2 } = event.detail
      setActionCO2(prev => prev + co2)
      setRecentActions(prev => [
        { action: type, co2, timestamp: new Date() },
        ...prev.slice(0, 2) // Garder seulement les 3 dernières actions
      ])
      
      // Animation de feedback
      setTimeout(() => {
        setRecentActions(prev => prev.slice(1))
      }, 3000)
    }

    window.addEventListener('user-action' as any, handleAction as EventListener)

    // Detect current mode from body class
    const checkMode = (): Mode => {
      if (document.body.classList.contains('sobriety-mode')) return 'sobriety'
      if (document.body.classList.contains('eco-mode')) return 'eco'
      return 'performance'
    }

    const interval = setInterval(() => {
      const mode = checkMode()
      if (mode === 'performance') {
        setPerformanceTime(prev => prev + 1)
      } else if (mode === 'eco') {
        setEcoTime(prev => prev + 1)
      } else {
        setSobrietyTime(prev => prev + 1)
      }
    }, 1000)

    return () => {
      clearInterval(interval)
      window.removeEventListener('user-action' as any, handleAction as EventListener)
    }
  }, [])

  // Calculate savings compared to Performance mode
  // Performance: ~0.8g CO2/min, ~3MB/min
  // Équilibré: ~0.15g CO2/min, ~0.5MB/min
  // Sobriété: ~0.05g CO2/min, ~0.1MB/min
  const performanceCO2 = (performanceTime / 60) * 0.8
  const ecoCO2 = (ecoTime / 60) * 0.15
  const sobrietyCO2 = (sobrietyTime / 60) * 0.05
  const totalUsedCO2 = performanceCO2 + ecoCO2 + sobrietyCO2
  
  // If all time was in performance mode
  const totalTime = performanceTime + ecoTime + sobrietyTime
  const wouldHaveUsedCO2 = (totalTime / 60) * 0.8
  const savedCO2 = Math.max(0, wouldHaveUsedCO2 - totalUsedCO2)

  const performanceData = (performanceTime / 60) * 3
  const ecoData = (ecoTime / 60) * 0.5
  const sobrietyData = (sobrietyTime / 60) * 0.1
  const totalUsedData = performanceData + ecoData + sobrietyData
  const wouldHaveUsedData = (totalTime / 60) * 3
  const savedData = Math.max(0, wouldHaveUsedData - totalUsedData)

  // Cache savings: each cached request saves ~0.5MB
  const cacheSavedData = cachedRequests * 0.5

  return (
    <div className="fixed bottom-4 right-4 z-50" role="complementary" aria-label="Calculateur d'empreinte carbone">
      <div className="bg-dark-bg border border-eco-green rounded-lg p-4 shadow-lg max-w-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-eco-green/20 flex items-center justify-center flex-shrink-0" aria-hidden="true">
            <Leaf className="w-5 h-5 text-eco-green" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <p className="text-sm font-medium text-white">
                🌱 Économies réalisées
              </p>
              <div 
                className="relative"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                onFocus={() => setShowTooltip(true)}
                onBlur={() => setShowTooltip(false)}
              >
                <button
                  type="button"
                  aria-label="Informations sur les économies"
                  className="focus:outline-none focus:ring-2 focus:ring-eco-green rounded"
                >
                  <Info className="w-4 h-4 text-gray-400 cursor-help" />
                </button>
                {showTooltip && (
                  <div 
                    className="absolute bottom-full right-0 mb-2 w-72 p-3 bg-gray-900 border border-gray-700 rounded-lg text-xs text-gray-300 shadow-xl z-10"
                    role="tooltip"
                  >
                    Ce site produit 90% moins de carbone que les sites de santé moyens grâce à :
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Rendu côté serveur (RSC)</li>
                      <li>JavaScript client minimal</li>
                      <li>Polices système (aucune requête externe)</li>
                      <li>Aucune image bitmap</li>
                      <li>Mode sombre optimisé OLED</li>
                      <li>Mise en cache agressive (LocalStorage)</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-gray-400 mb-1">CO₂ économisé</p>
                <p className="text-lg font-bold text-eco-green transition-all duration-300">
                  {savedCO2.toFixed(2)}g
                  {actionCO2 > 0 && (
                    <span className="ml-2 text-xs text-red-400 animate-pulse">
                      (+{actionCO2.toFixed(2)}g actions)
                    </span>
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Données économisées</p>
                <p className="text-lg font-bold text-eco-green">
                  {(savedData + cacheSavedData).toFixed(2)}MB
                </p>
              </div>
              {recentActions.length > 0 && (
                <div className="pt-2 border-t border-gray-700">
                  <p className="text-xs text-gray-400 mb-1">Dernières actions :</p>
                  {recentActions.map((action, idx) => (
                    <p key={idx} className="text-xs text-gray-500 animate-fade-in">
                      {action.action === 'pdf-opened' && '📄 PDF ouvert : +0.5g CO₂'}
                      {action.action === 'dark-mode' && '🌙 Mode sombre : -10% batterie'}
                      {action.action === 'image-hidden' && '🖼️ Image masquée : -400ko'}
                    </p>
                  ))}
                </div>
              )}
              {cachedRequests > 0 && (
                <div className="pt-2 border-t border-gray-700">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-medical-blue" />
                    <div>
                      <p className="text-xs text-gray-400">Requêtes mises en cache</p>
                      <p className="text-sm font-medium text-medical-blue">
                        {cachedRequests} requêtes ({cacheSavedData.toFixed(1)}MB économisés)
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Cette session
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

