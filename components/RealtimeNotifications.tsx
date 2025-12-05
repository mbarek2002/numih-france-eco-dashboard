'use client'

import { useState, useEffect } from 'react'
import { Bell, X, FileText, Calendar } from 'lucide-react'

interface Notification {
  id: string
  message: string
  type: 'document' | 'appointment'
  timestamp: Date
}

export default function RealtimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Simuler une notification après 30 secondes
    const timer1 = setTimeout(() => {
      const newNotification: Notification = {
        id: Date.now().toString(),
        message: 'Dr. Dupont a mis à jour votre ordonnance.',
        type: 'document',
        timestamp: new Date(),
      }
      setNotifications(prev => [newNotification, ...prev])
      setUnreadCount(prev => prev + 1)
      
      // Jouer un son de notification (optionnel)
      if (typeof window !== 'undefined' && 'Audio' in window) {
        // Créer un beep simple
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()
        
        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)
        
        oscillator.frequency.value = 800
        oscillator.type = 'sine'
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
        
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.5)
      }
    }, 30000) // 30 secondes

    // Simuler une autre notification après 60 secondes
    const timer2 = setTimeout(() => {
      const newNotification: Notification = {
        id: (Date.now() + 1).toString(),
        message: 'Nouveau rendez-vous disponible le 25 juin.',
        type: 'appointment',
        timestamp: new Date(),
      }
      setNotifications(prev => [newNotification, ...prev])
      setUnreadCount(prev => prev + 1)
    }, 60000) // 60 secondes

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const handleNotificationClick = (notification: Notification) => {
    // Marquer comme lu
    setUnreadCount(prev => Math.max(0, prev - 1))
    
    // Si c'est un document, "ajouter" un nouveau document
    if (notification.type === 'document') {
      // Déclencher un événement personnalisé pour que PatientDashboard réagisse
      window.dispatchEvent(new CustomEvent('new-document', {
        detail: {
          id: Date.now().toString(),
          name: 'Ordonnance mise à jour',
          date: new Date().toISOString().split('T')[0],
          type: 'PDF',
        }
      }))
    }
  }

  const handleClearAll = () => {
    setNotifications([])
    setUnreadCount(0)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-20 z-50 w-12 h-12 rounded-full bg-medical-blue text-white shadow-lg flex items-center justify-center hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-medical-blue focus:ring-offset-2 focus:ring-offset-dark-bg transition-all relative"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} non lues)` : ''}`}
        aria-expanded={isOpen}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="fixed top-20 right-20 z-50 w-80 bg-dark-bg border border-gray-700 rounded-lg shadow-xl max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </h3>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="text-xs text-gray-400 hover:text-white"
                  aria-label="Effacer toutes les notifications"
                >
                  Tout effacer
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
                aria-label="Fermer les notifications"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-2">
            {notifications.length === 0 ? (
              <p className="text-gray-400 text-sm p-4 text-center">
                Aucune notification
              </p>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className="w-full text-left p-3 hover:bg-gray-800 rounded-lg transition-colors mb-2 border border-gray-700"
                >
                  <div className="flex items-start gap-3">
                    {notification.type === 'document' ? (
                      <FileText className="w-5 h-5 text-medical-blue flex-shrink-0 mt-0.5" />
                    ) : (
                      <Calendar className="w-5 h-5 text-eco-green flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {notification.timestamp.toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </>
  )
}

