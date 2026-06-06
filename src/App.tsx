import { useApp } from './AppContext'
import Landing from './components/Landing'
import Experience from './components/Experience'
import Fallback from './components/Fallback'

export default function App() {
  const { screen } = useApp()
  if (screen === 'landing')    return <Landing />
  if (screen === 'experience') return <Experience />
  if (screen === 'fallback')   return <Fallback />
  return null
}
