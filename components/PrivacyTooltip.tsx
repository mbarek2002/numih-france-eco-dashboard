'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'

interface PrivacyTooltipProps {
  children: React.ReactNode
  explanation: string
  fieldName: string
}

export default function PrivacyTooltip({ children, explanation, fieldName }: PrivacyTooltipProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div className="relative inline-block">
      <div 
        className="flex items-center gap-2"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        tabIndex={0}
        role="button"
        aria-label={`Information sur ${fieldName}`}
        aria-describedby={`tooltip-${fieldName.replace(/\s+/g, '-').toLowerCase()}`}
      >
        {children}
        <button
          type="button"
          className="focus:outline-none focus:ring-2 focus:ring-medical-blue rounded"
          aria-label={`Afficher les informations sur ${fieldName}`}
        >
          <Info className="w-4 h-4 text-gray-400 cursor-help" aria-hidden="true" />
        </button>
      </div>
      {showTooltip && (
        <div 
          id={`tooltip-${fieldName.replace(/\s+/g, '-').toLowerCase()}`}
          className="absolute left-0 top-full mt-2 w-80 p-3 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-300 shadow-xl z-10"
          role="tooltip"
        >
          <p className="font-semibold text-white mb-1">{fieldName}</p>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  )
}

