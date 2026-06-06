import { useState } from 'react'
import { useApp } from '../AppContext'
import logoUrl from '../assets/logo.png'
import styles from '../styles/Landing.module.css'

export default function Landing() {
  const { setScreen } = useApp()
  const [requesting, setRequesting] = useState(false)

  const handleStart = async () => {
    setRequesting(true)
    try {
      // Permission check only — stream is stopped immediately; Experience will open its own.
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      stream.getTracks().forEach(t => t.stop())
      setScreen('experience')
    } catch {
      setScreen('fallback')
    }
  }

  return (
    <div className={styles.landing}>
      <img src={logoUrl} alt="La Chaza Radio" className={styles.logo} />
      <p className={styles.description}>
        Activa tu cámara, ponte los audífonos y escucha.
      </p>
      <button className={styles.button} onClick={handleStart} disabled={requesting}>
        {requesting ? 'Solicitando cámara...' : 'Iniciar'}
      </button>
    </div>
  )
}
