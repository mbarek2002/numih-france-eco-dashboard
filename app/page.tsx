import ResponsibilitySlider from '@/components/ResponsibilitySlider'
import ImpactCalculator from '@/components/ImpactCalculator'
import PatientDashboard from '@/components/PatientDashboard'
import AccessibilitySuite from '@/components/AccessibilitySuite'
import RealtimeNotifications from '@/components/RealtimeNotifications'
import AppointmentForm from '@/components/AppointmentForm'

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <ResponsibilitySlider />
      <RealtimeNotifications />
      <PatientDashboard />
      <ImpactCalculator />
      <AccessibilitySuite />
      <AppointmentForm />
    </div>
  )
}

