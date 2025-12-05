'use client'

import { useState, useEffect } from 'react'

interface FormattedDateProps {
  dateString: string
  format?: 'full' | 'short'
}

export default function FormattedDate({ dateString, format = 'short' }: FormattedDateProps) {
  const [formatted, setFormatted] = useState<string>('')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    // Formatage uniquement côté client pour éviter les erreurs d'hydratation
    const date = new Date(dateString)
    
    if (format === 'full') {
      setFormatted(
        date.toLocaleDateString('fr-FR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      )
    } else {
      setFormatted(date.toLocaleDateString('fr-FR'))
    }
  }, [dateString, format])

  // Pendant l'hydratation, afficher une version simple pour éviter le mismatch
  if (!isMounted) {
    // Format simple qui sera le même côté serveur et client
    const date = new Date(dateString)
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return <span suppressHydrationWarning>{`${day}/${month}/${year}`}</span>
  }

  return <span suppressHydrationWarning>{formatted}</span>
}

