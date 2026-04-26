import HeroSection from './HeroSection'
import LandingWorkflow from './LandingWorkflow'
import { useAuth } from '../context/AuthContext'

const HomePage = () => {
  const { isAuthenticated } = useAuth()

  return (
    <>
      <HeroSection isAuthenticated={isAuthenticated} />
      <LandingWorkflow isAuthenticated={isAuthenticated} />
    </>
  )
}

export default HomePage
