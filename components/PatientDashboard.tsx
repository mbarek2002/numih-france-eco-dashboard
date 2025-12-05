'use client'

import { useState, useEffect } from 'react'
import { Calendar, FileText, Trash2, User, Shield, MapPin, Download } from 'lucide-react'
import PrivacyTooltip from './PrivacyTooltip'
import FormattedDate from './FormattedDate'

interface Appointment {
  id: string
  date: string
  doctor: string
  specialty: string
}

interface Document {
  id: string
  name: string
  date: string
  type: string
}

export default function PatientDashboard() {
  const [currentMode, setCurrentMode] = useState<'performance' | 'eco' | 'sobriety'>('eco')
  const [showMap, setShowMap] = useState(false) // Afficher la carte uniquement en mode Performance
  const [showDoctorPhoto, setShowDoctorPhoto] = useState(false) // Afficher la photo uniquement en mode Performance

  // Détecter le mode actuel
  useEffect(() => {
    const checkMode = () => {
      if (document.body.classList.contains('sobriety-mode')) {
        setCurrentMode('sobriety')
        setShowMap(false)
        setShowDoctorPhoto(false)
      } else if (document.body.classList.contains('eco-mode')) {
        setCurrentMode('eco')
        setShowMap(false)
        setShowDoctorPhoto(false)
      } else {
        setCurrentMode('performance')
        setShowMap(true)
        setShowDoctorPhoto(true)
      }
    }

    checkMode()
    const interval = setInterval(checkMode, 100)

    return () => clearInterval(interval)
  }, [])

  // Écouter les événements de notifications et formulaire
  useEffect(() => {
    const handleNewDocument = (event: CustomEvent) => {
      const newDoc = event.detail
      setDocuments(prev => {
        const updated = [newDoc, ...prev]
        if (typeof window !== 'undefined') {
          localStorage.setItem('patient-documents', JSON.stringify(updated))
        }
        return updated
      })
    }

    const handleNewAppointment = (event: CustomEvent) => {
      const newApt = event.detail
      setAppointments(prev => {
        const updated = [newApt, ...prev]
        if (typeof window !== 'undefined') {
          localStorage.setItem('patient-appointments', JSON.stringify(updated))
        }
        return updated
      })
    }

    window.addEventListener('new-document', handleNewDocument as EventListener)
    window.addEventListener('appointment-added', handleNewAppointment as EventListener)

    return () => {
      window.removeEventListener('new-document', handleNewDocument as EventListener)
      window.removeEventListener('appointment-added', handleNewAppointment as EventListener)
    }
  }, [])

  // Valeurs par défaut (identiques serveur et client)
  const defaultAppointments: Appointment[] = [
    {
      id: '1',
      date: '2024-06-15',
      doctor: 'Dr. Martin Dubois',
      specialty: 'Cardiologie',
    },
    {
      id: '2',
      date: '2024-06-20',
      doctor: 'Dr. Sophie Laurent',
      specialty: 'Dermatologie',
    },
  ]

  const defaultDocuments: Document[] = [
    {
      id: '1',
      name: 'Résultats Analyse de Sang',
      date: '2024-05-10',
      type: 'PDF',
    },
    {
      id: '2',
      name: 'Ordonnance Médicale',
      date: '2024-05-15',
      type: 'PDF',
    },
  ]

  const defaultPatientData = {
    name: 'Jean Dupont',
    ssn: '1 85 12 75 123 45 67',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
  }

  // State initialisé avec les valeurs par défaut (identiques serveur/client)
  const [appointments, setAppointments] = useState<Appointment[]>(defaultAppointments)
  const [documents, setDocuments] = useState<Document[]>(defaultDocuments)
  const [patientData, setPatientData] = useState(defaultPatientData)
  const [isHydrated, setIsHydrated] = useState(false)

  // Charger depuis localStorage uniquement après l'hydratation
  useEffect(() => {
    setIsHydrated(true)
    
    // Charger les rendez-vous
    const cachedAppointments = localStorage.getItem('patient-appointments')
    if (cachedAppointments) {
      try {
        const parsed = JSON.parse(cachedAppointments)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAppointments(parsed)
          const current = parseInt(localStorage.getItem('cached-requests') || '0')
          localStorage.setItem('cached-requests', (current + 1).toString())
        }
      } catch (e) {
        console.error('Error parsing cached appointments:', e)
      }
    }

    // Charger les documents
    const cachedDocuments = localStorage.getItem('patient-documents')
    if (cachedDocuments) {
      try {
        const parsed = JSON.parse(cachedDocuments)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setDocuments(parsed)
          const current = parseInt(localStorage.getItem('cached-requests') || '0')
          localStorage.setItem('cached-requests', (current + 1).toString())
        }
      } catch (e) {
        console.error('Error parsing cached documents:', e)
      }
    }

    // Charger les données patient
    const cachedPatientData = localStorage.getItem('patient-data')
    if (cachedPatientData) {
      try {
        const parsed = JSON.parse(cachedPatientData)
        if (parsed && Object.keys(parsed).length > 0) {
          setPatientData(parsed)
          const current = parseInt(localStorage.getItem('cached-requests') || '0')
          localStorage.setItem('cached-requests', (current + 1).toString())
        }
      } catch (e) {
        console.error('Error parsing cached patient data:', e)
      }
    }
  }, [])

  // Save to cache whenever data changes
  useEffect(() => {
    if (typeof window !== 'undefined' && appointments.length > 0) {
      localStorage.setItem('patient-appointments', JSON.stringify(appointments))
    }
  }, [appointments])

  useEffect(() => {
    if (typeof window !== 'undefined' && documents.length > 0) {
      localStorage.setItem('patient-documents', JSON.stringify(documents))
    }
  }, [documents])

  useEffect(() => {
    if (typeof window !== 'undefined' && patientData.name) {
      localStorage.setItem('patient-data', JSON.stringify(patientData))
    }
  }, [patientData])

  const handleDeleteCache = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer toutes les données locales ? Cette action est irréversible.')) {
      setAppointments([])
      setDocuments([])
      setPatientData({
        name: '',
        ssn: '',
        email: '',
        phone: '',
      })
      // Clear localStorage if needed
      if (typeof window !== 'undefined') {
        localStorage.clear()
      }
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl" role="main">
      {/* Patient Info Section */}
      <section className="mb-8" aria-labelledby="patient-info-heading">
        <div className="bg-dark-bg border border-gray-800 rounded-lg p-6 glass-effect">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-medical-blue flex items-center justify-center" aria-hidden="true">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 id="patient-info-heading" className="text-2xl font-bold text-white">Informations Patient</h2>
              <p className="text-sm text-gray-400">Données personnelles protégées</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Nom complet
              </label>
              <p className="text-white font-medium" suppressHydrationWarning>{patientData.name || '—'}</p>
            </div>

            <div>
              <PrivacyTooltip
                explanation="Pourquoi avons-nous besoin de votre numéro de sécurité sociale ? Uniquement pour identifier votre dossier auprès des services de l'État et garantir la sécurité de vos données médicales. Cette information est cryptée et protégée conformément au RGPD."
                fieldName="Numéro de Sécurité Sociale"
              >
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Numéro de Sécurité Sociale
                </label>
                <p className="text-white font-medium">{patientData.ssn || '—'}</p>
              </PrivacyTooltip>
            </div>

            <div>
              <PrivacyTooltip
                explanation="Pourquoi avons-nous besoin de votre email ? Nous utilisons ceci uniquement pour vous envoyer la confirmation de vos rendez-vous et vos documents de santé, rien d'autre. Vos données ne sont jamais partagées avec des tiers."
                fieldName="Adresse Email"
              >
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Email
                </label>
                <p className="text-white font-medium">{patientData.email || '—'}</p>
              </PrivacyTooltip>
            </div>

            <div>
              <PrivacyTooltip
                explanation="Pourquoi avons-nous besoin de votre numéro de téléphone ? Uniquement pour vous contacter en cas d'urgence médicale ou pour confirmer vos rendez-vous par SMS. Nous ne l'utilisons jamais à des fins commerciales."
                fieldName="Numéro de Téléphone"
              >
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Téléphone
                </label>
                <p className="text-white font-medium">{patientData.phone || '—'}</p>
              </PrivacyTooltip>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-800">
            <button
              onClick={handleDeleteCache}
              className="flex items-center gap-2 px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-dark-bg transition-colors font-medium"
              aria-label="Supprimer toutes les données locales et le cache"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              Supprimer le cache local / Oubliez-moi
            </button>
            <p className="text-xs text-gray-500 mt-2">
              Conformément au RGPD, vous pouvez demander la suppression de vos données
            </p>
          </div>
        </div>
      </section>

      {/* Appointments Section */}
      <section className="mb-8" aria-labelledby="appointments-heading">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-6 h-6 text-medical-blue" aria-hidden="true" />
          <h2 id="appointments-heading" className="text-2xl font-bold text-white">Rendez-vous</h2>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-dark-bg border border-gray-800 rounded-lg p-8 text-center">
            <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">Aucun rendez-vous programmé</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-dark-bg border border-gray-800 rounded-lg p-6 glass-effect transition-all duration-300"
              >
                {/* Photo du médecin (uniquement en mode Performance) */}
                {showDoctorPhoto && currentMode === 'performance' ? (
                  <div className="mb-4 animate-fade-in">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-medical-blue to-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-3">
                      {apt.doctor.split(' ')[1]?.[0] || 'D'}
                    </div>
                    <p className="text-xs text-gray-400">Photo du médecin</p>
                  </div>
                ) : null}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="text-white font-semibold" suppressHydrationWarning>
                      <FormattedDate dateString={apt.date} format="full" />
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-400">Médecin</p>
                    <p className="text-white font-medium" suppressHydrationWarning>{apt.doctor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Spécialité</p>
                    <p className="text-medical-blue" suppressHydrationWarning>{apt.specialty}</p>
                  </div>
                </div>

                {/* Carte Google Maps (uniquement en mode Performance) */}
                {showMap && currentMode === 'performance' ? (
                  <div className="mt-4 p-3 bg-gray-900 rounded-lg animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-medical-blue" />
                      <p className="text-sm font-medium text-white">Lieu du rendez-vous</p>
                    </div>
                    <div className="w-full h-32 bg-gradient-to-br from-gray-700 to-gray-800 rounded flex items-center justify-center relative overflow-hidden">
                      {/* Fausse carte Google Maps */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-2 left-2 w-16 h-16 border-2 border-medical-blue rounded"></div>
                        <div className="absolute bottom-4 left-4 w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-gray-500">
                          Google Maps
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 z-10">12 rue de la Paix, 75001 Paris</p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 p-3 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-medical-blue" />
                      <p className="text-sm text-white">12 rue de la Paix, 75001 Paris</p>
                    </div>
                    {currentMode === 'sobriety' && (
                      <p className="text-xs text-eco-green mt-2 animate-fade-in">
                        En masquant la carte, vous avez économisé 400ko de données.
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Documents Section */}
      <section aria-labelledby="documents-heading">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-medical-blue" aria-hidden="true" />
          <h2 id="documents-heading" className="text-2xl font-bold text-white">Documents</h2>
        </div>

        {documents.length === 0 ? (
          <div className="bg-dark-bg border border-gray-800 rounded-lg p-8 text-center">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">Aucun document disponible</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-dark-bg border border-gray-800 rounded-lg p-6 glass-effect hover:border-medical-blue transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-2" suppressHydrationWarning>{doc.name}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-400" suppressHydrationWarning>
                        <FormattedDate dateString={doc.date} format="short" />
                      </span>
                      <span className="px-2 py-1 bg-gray-800 rounded text-gray-300" suppressHydrationWarning>
                        {doc.type}
                      </span>
                    </div>
                  </div>
                  <FileText className="w-5 h-5 text-medical-blue flex-shrink-0" />
                </div>
                <button
                  onClick={() => {
                    // Simuler l'ouverture d'un PDF
                    window.dispatchEvent(new CustomEvent('user-action', {
                      detail: { type: 'pdf-opened', co2: 0.5 }
                    }))
                    
                    // Afficher un message de simulation
                    alert('📄 Document ouvert (simulation)\n\nEn mode réel, ce document serait téléchargé depuis le serveur sécurisé.')
                  }}
                  className="w-full mt-4 px-4 py-2 bg-medical-blue text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-medical-blue transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Ouvrir le document
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

