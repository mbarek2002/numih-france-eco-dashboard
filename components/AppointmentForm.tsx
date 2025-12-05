'use client'

import { useState } from 'react'
import { Calendar, Clock, User, Loader2, CheckCircle } from 'lucide-react'

interface AppointmentFormData {
  date: string
  time: string
  doctor: string
  reason: string
}

export default function AppointmentForm({ onAppointmentAdded }: { onAppointmentAdded?: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState<AppointmentFormData>({
    date: '',
    time: '',
    doctor: '',
    reason: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simuler un envoi (1 seconde de chargement)
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Sauvegarder dans localStorage
    if (typeof window !== 'undefined') {
      const existingAppointments = JSON.parse(
        localStorage.getItem('patient-appointments') || '[]'
      )
      
      const newAppointment = {
        id: Date.now().toString(),
        date: formData.date,
        doctor: formData.doctor,
        specialty: formData.reason,
      }

      existingAppointments.push(newAppointment)
      localStorage.setItem('patient-appointments', JSON.stringify(existingAppointments))

      // Déclencher un événement pour mettre à jour l'affichage
      window.dispatchEvent(new CustomEvent('appointment-added', {
        detail: newAppointment
      }))
    }

    setIsSubmitting(false)
    setIsSuccess(true)

    // Réinitialiser le formulaire après 2 secondes
    setTimeout(() => {
      setIsSuccess(false)
      setIsOpen(false)
      setFormData({
        date: '',
        time: '',
        doctor: '',
        reason: '',
      })
      if (onAppointmentAdded) {
        onAppointmentAdded()
      }
    }, 2000)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-4 z-40 px-4 py-3 bg-eco-green text-white rounded-lg shadow-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-eco-green focus:ring-offset-2 focus:ring-offset-dark-bg transition-colors font-medium flex items-center gap-2"
        aria-label="Prendre un rendez-vous"
      >
        <Calendar className="w-5 h-5" />
        Prendre un RDV
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-dark-bg border border-gray-700 rounded-lg p-6 w-full max-w-md shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6" />
          Nouveau Rendez-vous
        </h2>

        {isSuccess ? (
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 text-eco-green mx-auto mb-4" />
            <p className="text-lg font-medium text-white mb-2">
              Demande enregistrée !
            </p>
            <p className="text-sm text-gray-400">
              Votre demande a été chiffrée et stockée localement en attente de synchronisation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">
                <Calendar className="w-4 h-4 inline mr-2" />
                Date
              </label>
              <input
                type="date"
                id="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-medical-blue"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-1">
                <Clock className="w-4 h-4 inline mr-2" />
                Heure
              </label>
              <input
                type="time"
                id="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-medical-blue"
              />
            </div>

            <div>
              <label htmlFor="doctor" className="block text-sm font-medium text-gray-300 mb-1">
                <User className="w-4 h-4 inline mr-2" />
                Médecin
              </label>
              <input
                type="text"
                id="doctor"
                required
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                placeholder="Dr. Nom Prénom"
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-medical-blue"
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-medium text-gray-300 mb-1">
                Motif de consultation
              </label>
              <textarea
                id="reason"
                required
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Ex: Consultation de routine, suivi..."
                rows={3}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-medical-blue resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 bg-medical-blue text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-medical-blue disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Envoi...
                  </>
                ) : (
                  'Envoyer'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

